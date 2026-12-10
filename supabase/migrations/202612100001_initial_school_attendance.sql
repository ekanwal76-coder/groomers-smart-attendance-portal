create extension if not exists pgcrypto;

create table public.roles (
  id uuid primary key default gen_random_uuid(),
  key text not null unique check (key in ('super_admin', 'school_admin', 'teacher', 'parent', 'student')),
  label text not null,
  permissions text[] not null default '{}'
);

insert into public.roles (key, label, permissions) values
  ('super_admin', 'Super Admin', array['manage_schools', 'manage_students', 'edit_attendance', 'view_reports', 'manage_users', 'scan_attendance']),
  ('school_admin', 'School Admin', array['manage_students', 'edit_attendance', 'view_reports', 'manage_users', 'scan_attendance']),
  ('teacher', 'Teacher', array['edit_attendance', 'view_reports', 'scan_attendance']),
  ('parent', 'Parent', array['view_child_attendance']),
  ('student', 'Student', array['view_own_attendance'])
on conflict (key) do nothing;

create table public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  timezone text not null default 'Asia/Singapore',
  created_at timestamptz not null default now()
);

create table public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  school_id uuid references public.schools (id) on delete set null,
  role_id uuid not null references public.roles (id),
  full_name text not null,
  email text not null unique,
  created_at timestamptz not null default now(),
  unique (id, school_id)
);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  grade text not null,
  section text not null,
  homeroom_teacher_id uuid references public.users (id) on delete set null,
  created_at timestamptz not null default now(),
  unique (school_id, grade, section),
  unique (id, school_id),
  foreign key (homeroom_teacher_id, school_id) references public.users (id, school_id)
);

create table public.students (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  class_id uuid references public.classes (id) on delete set null,
  roll_number text not null,
  full_name text not null,
  guardian_name text not null,
  date_of_birth date,
  phone text,
  address text,
  photo_url text,
  created_at timestamptz not null default now(),
  unique (school_id, roll_number),
  unique (id, school_id)
);

create table public.student_guardians (
  school_id uuid not null references public.schools (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  user_id uuid not null references public.users (id) on delete cascade,
  relationship text,
  may_receive_notifications boolean not null default true,
  created_at timestamptz not null default now(),
  primary key (student_id, user_id),
  foreign key (student_id, school_id) references public.students (id, school_id) on delete cascade,
  foreign key (user_id, school_id) references public.users (id, school_id) on delete cascade
);

create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  class_id uuid references public.classes (id) on delete set null,
  attendance_date date not null default current_date,
  status text not null check (status in ('present', 'late', 'absent', 'excused')),
  check_in_at timestamptz,
  marked_by uuid references public.users (id) on delete set null,
  source text not null default 'manual' check (source in ('manual', 'qr', 'import')),
  created_at timestamptz not null default now(),
  unique (student_id, attendance_date),
  foreign key (student_id, school_id) references public.students (id, school_id) on delete cascade,
  foreign key (class_id, school_id) references public.classes (id, school_id)
);

create table public.attendance_logs (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  actor_id uuid references public.users (id) on delete set null,
  student_id uuid references public.students (id) on delete set null,
  event_type text not null,
  details jsonb not null default '{}'::jsonb,
  terminal text,
  created_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  channel text not null check (channel in ('sms', 'whatsapp', 'email')),
  message text not null,
  status text not null default 'queued' check (status in ('queued', 'sent', 'delivered', 'failed')),
  provider_reference text,
  sent_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (student_id, school_id) references public.students (id, school_id) on delete cascade
);

create table public.qr_codes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (student_id, school_id) references public.students (id, school_id) on delete cascade
);

create table public.id_cards (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  template text not null default 'standard',
  issued_at timestamptz not null default now(),
  revoked_at timestamptz,
  foreign key (student_id, school_id) references public.students (id, school_id) on delete cascade
);

create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  achievement_key text not null,
  title text not null,
  awarded_at timestamptz not null default now(),
  metadata jsonb not null default '{}'::jsonb,
  unique (student_id, achievement_key, awarded_at),
  foreign key (student_id, school_id) references public.students (id, school_id) on delete cascade
);

create index users_school_role_idx on public.users (school_id, role_id);
create index classes_school_grade_idx on public.classes (school_id, grade);
create index students_school_class_idx on public.students (school_id, class_id);
create index students_name_search_idx on public.students using gin (to_tsvector('simple', full_name));
create index student_guardians_user_idx on public.student_guardians (user_id);
create index attendance_school_date_idx on public.attendance (school_id, attendance_date desc);
create index attendance_student_date_idx on public.attendance (student_id, attendance_date desc);
create index attendance_logs_school_created_idx on public.attendance_logs (school_id, created_at desc);
create index notifications_school_created_idx on public.notifications (school_id, created_at desc);
create index qr_codes_student_idx on public.qr_codes (student_id, revoked_at);
create index achievements_school_awarded_idx on public.achievements (school_id, awarded_at desc);

create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select r.key
  from public.users u
  join public.roles r on r.id = u.role_id
  where u.id = auth.uid()
  limit 1
$$;

create or replace function public.current_user_school_ids()
returns setof uuid
language sql
stable
security definer
set search_path = public
as $$
  select u.school_id
  from public.users u
  where u.id = auth.uid() and u.school_id is not null
$$;

create or replace function public.has_school_role(target_school uuid, allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.users u
    join public.roles r on r.id = u.role_id
    where u.id = auth.uid()
      and (r.key = 'super_admin' or (u.school_id = target_school and r.key = any(allowed_roles)))
  )
$$;

create or replace function public.can_manage_class(target_school uuid, target_class uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.has_school_role(target_school, array['school_admin'])
    or exists (
      select 1
      from public.classes c
      join public.users u on u.id = auth.uid()
      join public.roles r on r.id = u.role_id
      where c.id = target_class
        and c.school_id = target_school
        and c.homeroom_teacher_id = auth.uid()
        and u.school_id = target_school
        and r.key = 'teacher'
    )
$$;

create or replace function public.can_manage_student(target_school uuid, target_student uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.students s
    where s.id = target_student
      and s.school_id = target_school
      and public.can_manage_class(s.school_id, s.class_id)
  )
$$;

alter table public.roles enable row level security;
alter table public.schools enable row level security;
alter table public.users enable row level security;
alter table public.classes enable row level security;
alter table public.students enable row level security;
alter table public.student_guardians enable row level security;
alter table public.attendance enable row level security;
alter table public.attendance_logs enable row level security;
alter table public.notifications enable row level security;
alter table public.qr_codes enable row level security;
alter table public.id_cards enable row level security;
alter table public.achievements enable row level security;

create policy "Authenticated users can read role definitions" on public.roles for select to authenticated using (true);
create policy "Users can read schools in their scope" on public.schools for select to authenticated using (id in (select public.current_user_school_ids()) or public.current_user_role() = 'super_admin');
create policy "Super admins can create schools" on public.schools for insert to authenticated with check (public.current_user_role() = 'super_admin');
create policy "School admins can update their school" on public.schools for update to authenticated using (public.has_school_role(id, array['school_admin'])) with check (public.has_school_role(id, array['school_admin']));

create policy "Users can read authorized school profiles" on public.users for select to authenticated using (id = auth.uid() or public.has_school_role(school_id, array['school_admin', 'teacher']));
create policy "School admins can read school users" on public.users for select to authenticated using (public.has_school_role(school_id, array['school_admin']));
create policy "School admins can create non-admin school users" on public.users for insert to authenticated with check (
  public.current_user_role() = 'super_admin'
  or (
    public.has_school_role(school_id, array['school_admin'])
    and exists (select 1 from public.roles r where r.id = role_id and r.key in ('teacher', 'parent', 'student'))
  )
);
create policy "School admins can update non-admin school users" on public.users for update to authenticated using (public.has_school_role(school_id, array['school_admin'])) with check (
  public.current_user_role() = 'super_admin'
  or (
    public.has_school_role(school_id, array['school_admin'])
    and exists (select 1 from public.roles r where r.id = role_id and r.key in ('teacher', 'parent', 'student'))
  )
);
create policy "Super admins can delete users" on public.users for delete to authenticated using (public.current_user_role() = 'super_admin');

create policy "School staff can read assigned classes" on public.classes for select to authenticated using (public.has_school_role(school_id, array['school_admin']) or public.can_manage_class(school_id, id));
create policy "School admins can manage classes" on public.classes for all to authenticated using (public.has_school_role(school_id, array['school_admin'])) with check (public.has_school_role(school_id, array['school_admin']));

create policy "School staff can read assigned students" on public.students for select to authenticated using (public.has_school_role(school_id, array['school_admin']) or public.can_manage_class(school_id, class_id));
create policy "Guardians can read linked students" on public.students for select to authenticated using (exists (select 1 from public.student_guardians g where g.student_id = students.id and g.user_id = auth.uid()));
create policy "School admins can manage student roster" on public.students for all to authenticated using (public.has_school_role(school_id, array['school_admin'])) with check (public.has_school_role(school_id, array['school_admin']));
create policy "Teachers can update assigned class students" on public.students for update to authenticated using (public.can_manage_class(school_id, class_id)) with check (public.can_manage_class(school_id, class_id));

create policy "Users can view their student guardian links" on public.student_guardians for select to authenticated using (user_id = auth.uid() or public.has_school_role(school_id, array['school_admin']));
create policy "School admins can manage student guardian links" on public.student_guardians for all to authenticated using (public.has_school_role(school_id, array['school_admin'])) with check (public.has_school_role(school_id, array['school_admin']));

create policy "School staff can read assigned attendance" on public.attendance for select to authenticated using (public.has_school_role(school_id, array['school_admin']) or public.can_manage_student(school_id, student_id));
create policy "Guardians can read linked student attendance" on public.attendance for select to authenticated using (exists (select 1 from public.student_guardians g where g.student_id = attendance.student_id and g.user_id = auth.uid()));
create policy "Authorized staff can record attendance" on public.attendance for insert to authenticated with check (public.can_manage_class(school_id, class_id) and (marked_by is null or marked_by = auth.uid()));
create policy "Authorized staff can correct attendance" on public.attendance for update to authenticated using (public.can_manage_class(school_id, class_id)) with check (public.can_manage_class(school_id, class_id) and (marked_by is null or marked_by = auth.uid()));
create policy "Authorized staff can remove attendance" on public.attendance for delete to authenticated using (public.has_school_role(school_id, array['school_admin']));

create policy "School admins can read audit history" on public.attendance_logs for select to authenticated using (public.has_school_role(school_id, array['school_admin']));
create policy "School staff can append audit events" on public.attendance_logs for insert to authenticated with check (public.has_school_role(school_id, array['school_admin', 'teacher']) and (actor_id is null or actor_id = auth.uid()));

create policy "School staff can manage assigned student notifications" on public.notifications for all to authenticated using (public.can_manage_student(school_id, student_id)) with check (public.can_manage_student(school_id, student_id));
create policy "Guardians can read linked notifications" on public.notifications for select to authenticated using (exists (select 1 from public.student_guardians g where g.student_id = notifications.student_id and g.user_id = auth.uid()));
create policy "School staff can manage assigned student QR codes" on public.qr_codes for all to authenticated using (public.can_manage_student(school_id, student_id)) with check (public.can_manage_student(school_id, student_id));
create policy "School staff can manage assigned student ID cards" on public.id_cards for all to authenticated using (public.can_manage_student(school_id, student_id)) with check (public.can_manage_student(school_id, student_id));

create policy "School staff can view assigned student achievements" on public.achievements for select to authenticated using (public.can_manage_student(school_id, student_id));
create policy "Guardians can view linked student achievements" on public.achievements for select to authenticated using (exists (select 1 from public.student_guardians g where g.student_id = achievements.student_id and g.user_id = auth.uid()));
create policy "School staff can award assigned student achievements" on public.achievements for insert to authenticated with check (public.can_manage_student(school_id, student_id));
