"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Download, FileSpreadsheet, FileText, Search } from "lucide-react";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { students } from "@/lib/mock-data";
import { downloadCsv } from "@/lib/utils";

export function ReportsSection() {
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("Daily");
  const rows = useMemo(() => students.filter((student) => `${student.name} ${student.className} ${student.rollNumber}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const exportRows = [["Student", "Roll number", "Class", "Status", "Arrival"], ...rows.map((student) => [student.name, student.rollNumber, `${student.className} ${student.section}`, student.attendance, student.checkIn ?? "Not checked in"])];

  return (
    <>
      <PageHeading eyebrow="Insights that inspire action" title="Reports that bring clarity." description="Explore daily, weekly, monthly, student, and class attendance at a glance." action={<Button onClick={() => downloadCsv(`attendance-${period.toLowerCase()}-report.csv`, exportRows)}><Download size={16} /> Export spreadsheet</Button>} />
      <div className="mb-5 flex flex-wrap gap-2">{["Daily", "Weekly", "Monthly", "Student", "Class"].map((item) => <button key={item} onClick={() => setPeriod(item)} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${period === item ? "bg-brand text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700"}`}>{item}</button>)}</div>
      <section className="grid gap-4 sm:grid-cols-3">
        {[["Average attendance", "96.8%", "+1.2%"], ["On-time arrivals", "92.4%", "+0.8%"], ["Learners to follow up", "18", "Review today"]].map(([label, value, note]) => <Card key={label} className="p-5"><p className="text-xs font-medium text-muted">{label}</p><p className="mt-3 font-display text-3xl font-semibold">{value}</p><p className="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">{note}</p></Card>)}
      </section>
      <Card className="mt-5 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5 dark:border-slate-800"><div><h2 className="font-display text-base font-semibold">Attendance detail</h2><p className="mt-1 text-xs text-muted">{period} view · sample school records</p></div><label className="flex h-10 min-w-[220px] items-center gap-2 rounded-xl border border-slate-200 px-3 dark:border-slate-700"><Search size={15} className="text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search report rows" placeholder="Search learner or class..." className="w-full bg-transparent text-xs outline-none" /></label></div>
        <div className="soft-scrollbar overflow-x-auto"><table className="w-full min-w-[620px] text-left"><thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400 dark:bg-slate-900"><tr><th className="px-5 py-3">Learner</th><th className="px-5 py-3">Class</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Arrival time</th></tr></thead><tbody className="divide-y divide-slate-100 dark:divide-slate-800">{rows.map((student) => <tr key={student.id}><td className="px-5 py-4"><p className="text-sm font-semibold">{student.name}</p><p className="font-mono text-[11px] text-muted">{student.rollNumber}</p></td><td className="px-5 py-4 text-sm text-muted">{student.className} · {student.section}</td><td className="px-5 py-4"><Badge tone={student.attendance === "present" ? "green" : student.attendance === "late" ? "amber" : "red"}>{student.attendance}</Badge></td><td className="px-5 py-4 text-sm text-muted">{student.checkIn ?? "—"}</td></tr>)}</tbody></table></div>
      </Card>
      <div className="mt-5 grid gap-4 md:grid-cols-2"><Card className="flex items-center gap-4 p-5"><span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"><FileSpreadsheet size={20} /></span><div className="flex-1"><h3 className="text-sm font-semibold">Spreadsheet export</h3><p className="mt-1 text-xs text-muted">Download the filtered view as CSV for Excel.</p></div><Button variant="secondary" className="min-h-9 px-3 text-xs" onClick={() => downloadCsv("attendance-report.csv", exportRows)}><Download size={14} /> CSV</Button></Card><Card className="flex items-center gap-4 p-5"><span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-brand dark:bg-blue-400/10 dark:text-sky-300"><FileText size={20} /></span><div className="flex-1"><h3 className="text-sm font-semibold">Print-ready report</h3><p className="mt-1 text-xs text-muted">Use your browser’s print dialog to save this report as PDF.</p></div><Button variant="secondary" className="min-h-9 px-3 text-xs" onClick={() => window.print()}><CalendarDays size={14} /> Print</Button></Card></div>
    </>
  );
}
