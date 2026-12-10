"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, Clock3, QrCode, Search } from "lucide-react";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { students as initialStudents } from "@/lib/mock-data";
import type { AttendanceStatus } from "@/types/school";

const statuses: AttendanceStatus[] = ["present", "late", "absent", "excused"];

export function AttendanceManagementSection() {
  const [records, setRecords] = useState(initialStudents);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [notice, setNotice] = useState("");
  const visible = useMemo(() => records.filter((student) =>
    `${student.name} ${student.rollNumber} ${student.className}`.toLowerCase().includes(query.toLowerCase())
    && (statusFilter === "all" || student.attendance === statusFilter)), [query, records, statusFilter]);

  const updateStatus = (id: string, attendance: AttendanceStatus) => {
    setRecords((current) => current.map((student) => student.id === id ? { ...student, attendance, checkIn: attendance === "present" ? "08:03 AM" : student.checkIn } : student));
    setNotice("Attendance updated in this demo session.");
  };

  return (
    <>
      <PageHeading eyebrow="Daily operations" title="A thoughtful roll call." description="A clear, calm view of who is here, who is on their way, and who may need a check-in." action={<Link href="/attendance/scan" className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"><QrCode size={16} /> Open QR scanner</Link>} />
      <section className="mb-5 grid gap-3 sm:grid-cols-3">
        {[["Present", records.filter((item) => item.attendance === "present").length, "text-emerald-700 bg-emerald-50 dark:bg-emerald-400/10 dark:text-emerald-300"], ["Late", records.filter((item) => item.attendance === "late").length, "text-amber-800 bg-amber-50 dark:bg-amber-400/10 dark:text-amber-300"], ["Absent", records.filter((item) => item.attendance === "absent").length, "text-rose-700 bg-rose-50 dark:bg-rose-400/10 dark:text-rose-300"]].map(([label, count, color]) => <Card key={String(label)} className="flex items-center gap-3 p-4"><span className={`grid h-10 w-10 place-items-center rounded-xl ${color}`}>{label === "Present" ? <Check size={18} /> : <Clock3 size={18} />}</span><div><p className="text-xs text-muted">{label}</p><p className="font-display text-xl font-semibold">{count}</p></div></Card>)}
      </section>
      {notice && <p role="status" className="mb-4 text-xs text-emerald-700 dark:text-emerald-300">{notice}</p>}
      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 dark:border-slate-800"><label className="flex h-10 min-w-[220px] items-center gap-2 rounded-xl border border-slate-200 px-3 dark:border-slate-700"><Search size={16} className="text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search attendance roster" placeholder="Find a student..." className="w-full bg-transparent text-sm outline-none" /></label><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter attendance status" className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs dark:border-slate-700 dark:bg-slate-900"><option value="all">All statuses</option>{statuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></div>
        <div className="soft-scrollbar overflow-x-auto"><table className="w-full min-w-[680px] text-left"><thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400 dark:bg-slate-900"><tr><th className="px-5 py-3">Learner</th><th className="px-5 py-3">Class</th><th className="px-5 py-3">Arrival</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Update</th></tr></thead><tbody className="divide-y divide-slate-100 dark:divide-slate-800">{visible.map((student) => <tr key={student.id}><td className="px-5 py-4"><p className="text-sm font-semibold">{student.name}</p><p className="mt-0.5 font-mono text-[11px] text-muted">{student.rollNumber}</p></td><td className="px-5 py-4 text-sm text-muted">{student.className} · {student.section}</td><td className="px-5 py-4 text-sm text-muted">{student.checkIn ?? "—"}</td><td className="px-5 py-4"><Badge tone={student.attendance === "present" ? "green" : student.attendance === "late" ? "amber" : student.attendance === "absent" ? "red" : "slate"}>{student.attendance}</Badge></td><td className="px-5 py-4"><select value={student.attendance} onChange={(event) => updateStatus(student.id, event.target.value as AttendanceStatus)} aria-label={`Update ${student.name} attendance`} className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs dark:border-slate-700 dark:bg-slate-900">{statuses.map((status) => <option key={status}>{status}</option>)}</select></td></tr>)}</tbody></table></div>
      </Card>
      <p className="mt-4 text-center text-xs text-muted">This prototype updates the current session only. Connect Supabase for persistent, permission-aware attendance records.</p>
    </>
  );
}
