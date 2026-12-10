do $$
begin
  if exists (
    select 1
    from public.attendance a
    join public.classes c on c.id = a.class_id
    where a.school_id <> c.school_id
  ) then
    raise exception 'Attendance contains cross-school class references; reconcile them before applying this migration.';
  end if;
end;
$$;

alter table public.attendance
  add column event_id uuid not null default gen_random_uuid(),
  add constraint attendance_event_id_key unique (event_id);

alter table public.attendance
  drop constraint if exists attendance_class_id_fkey;

alter table public.attendance
  add constraint attendance_class_school_fkey
  foreign key (class_id, school_id)
  references public.classes (id, school_id);

drop policy if exists "Authorized staff can record attendance" on public.attendance;

revoke insert on public.attendance from anon, authenticated;

create or replace function public.record_attendance(
  p_student_id uuid,
  p_event_id uuid,
  p_source text default 'qr'
)
returns table (
  attendance_id uuid,
  outcome text,
  attendance_date date,
  check_in_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_student public.students%rowtype;
  v_timezone text;
  v_check_in_at timestamptz := pg_catalog.clock_timestamp();
  v_attendance_date date;
  v_attendance_id uuid;
  v_existing_check_in_at timestamptz;
  v_rows_inserted integer;
begin
  if auth.uid() is null then
    raise exception using errcode = '42501', message = 'Authentication is required to record attendance.';
  end if;

  if p_event_id is null then
    raise exception using errcode = '22023', message = 'An attendance event ID is required.';
  end if;

  if p_source is null or p_source not in ('qr', 'manual') then
    raise exception using errcode = '22023', message = 'Attendance source must be qr or manual.';
  end if;

  select s.*
    into v_student
    from public.students s
    where s.id = p_student_id;

  if not found or not public.can_manage_student(v_student.school_id, v_student.id) then
    raise exception using errcode = '42501', message = 'You are not authorized to record attendance for this student.';
  end if;

  select s.timezone
    into v_timezone
    from public.schools s
    where s.id = v_student.school_id;

  if v_timezone is null then
    raise exception using errcode = '22023', message = 'The school timezone is not configured.';
  end if;

  v_check_in_at := pg_catalog.clock_timestamp();
  v_attendance_date := (v_check_in_at at time zone v_timezone)::date;

  insert into public.attendance (
    school_id,
    student_id,
    class_id,
    attendance_date,
    status,
    check_in_at,
    marked_by,
    source,
    event_id
  )
  values (
    v_student.school_id,
    v_student.id,
    v_student.class_id,
    v_attendance_date,
    'present',
    v_check_in_at,
    auth.uid(),
    p_source,
    p_event_id
  )
  on conflict do nothing
  returning id into v_attendance_id;

  get diagnostics v_rows_inserted = row_count;

  if v_rows_inserted = 1 then
    return query
      select v_attendance_id, 'recorded'::text, v_attendance_date, v_check_in_at;
    return;
  end if;

  select a.id, a.attendance_date, a.check_in_at
    into v_attendance_id, v_attendance_date, v_existing_check_in_at
    from public.attendance a
    where a.event_id = p_event_id
      and a.student_id = v_student.id;

  if found then
    return query
      select v_attendance_id, 'duplicate_event'::text, v_attendance_date, v_existing_check_in_at;
    return;
  end if;

  select a.id, a.attendance_date, a.check_in_at
    into v_attendance_id, v_attendance_date, v_existing_check_in_at
    from public.attendance a
    where a.student_id = v_student.id
      and a.attendance_date = (v_check_in_at at time zone v_timezone)::date;

  if found then
    return query
      select v_attendance_id, 'already_marked'::text, v_attendance_date, v_existing_check_in_at;
    return;
  end if;

  raise exception using errcode = '23505', message = 'The attendance event ID is already in use.';
end;
$function$;

revoke all on function public.record_attendance(uuid, uuid, text) from public, anon;
grant execute on function public.record_attendance(uuid, uuid, text) to authenticated;

drop policy if exists "School staff can manage assigned student notifications" on public.notifications;

create policy "School staff can read assigned student notifications"
  on public.notifications
  for select
  to authenticated
  using (public.can_manage_student(school_id, student_id));
