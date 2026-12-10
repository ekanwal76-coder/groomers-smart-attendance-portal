import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2, Clock3, QrCode, TrendingUp, Users } from "lucide-react";
import { AttendanceTrendChart } from "@/components/data/attendance-trend-chart";
import { PageHeading } from "@/components/layout/page-heading";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { students } from "@/lib/mock-data";
import { initials } from "@/lib/utils";

export function DashboardOverview() {
  const recent = students.slice(0, 4);
  return (
    <>
      <PageHeading eyebrow="Tuesday · A fresh start" title="Good morning, Elena." description="Every student present today is another step toward a brighter future." action={<Link href="/attendance/scan" className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"><QrCode size={16} /> Scan attendance</Link>} />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total students" value={1458} change="+2.4%" icon={Users} iconTone="text-brand" />
        <StatCard label="Present today" value={1426} change="+1.8%" icon={CheckCircle2} iconTone="text-emerald-600" />
        <StatCard label="Absent students" value={14} change="-3 this week" trend="down" icon={AlertCircle} iconTone="text-rose-500" />
        <StatCard label="Late arrivals" value={18} change="-12.0%" trend="down" icon={Clock3} iconTone="text-amber-600" />
        <StatCard label="Attendance rate" value={98} suffix="%" change="+0.6%" icon={TrendingUp} iconTone="text-cyan-600" />
      </section>
      <p className="mt-2 text-right text-[10px] text-muted">Illustrative school data · connect Supabase for live campus metrics</p>
      <section className="mt-5 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <Card className="p-5 sm:p-6">
          <div className="mb-3 flex items-start justify-between"><div><h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">Attendance, at a glance</h2><p className="mt-1 text-xs text-muted">A steady rhythm across the last seven school days</p></div><Badge tone="green"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Healthy trend</Badge></div>
          <AttendanceTrendChart />
        </Card>
        <Card className="flex flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between"><div><h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">Today’s rhythm</h2><p className="mt-1 text-xs text-muted">Campus arrival pulse</p></div><span className="rounded-xl bg-blue-50 p-2 text-brand dark:bg-blue-400/10 dark:text-sky-300"><Clock3 size={17} /></span></div>
          <div className="mt-7 space-y-5">
            {[["Before 8:00 AM", "78%", "bg-brand"], ["8:00–8:15 AM", "17%", "bg-cyan-500"], ["After 8:15 AM", "5%", "bg-amber-500"]].map(([label, percent, color]) => <div key={label}><div className="mb-2 flex justify-between text-xs"><span className="font-medium text-slate-700 dark:text-slate-200">{label}</span><span className="font-semibold text-slate-900 dark:text-white">{percent}</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className={`h-full rounded-full ${color}`} style={{ width: percent }} /></div></div>)}
          </div>
          <p className="mt-auto pt-7 text-xs leading-5 text-muted">A calm, consistent arrival routine helps students begin the day ready to learn.</p>
        </Card>
      </section>
      <section className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_.8fr]">
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800 sm:px-6"><div><h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">Recent arrivals</h2><p className="mt-1 text-xs text-muted">Every arrival is a moment worth noticing.</p></div><Link href="/attendance" className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline dark:text-sky-300">View attendance <ArrowRight size={13} /></Link></div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {recent.map((student) => <div key={student.id} className="flex items-center gap-3 px-5 py-3.5 sm:px-6"><span className="grid h-9 w-9 place-items-center rounded-full bg-blue-50 text-xs font-semibold text-brand dark:bg-slate-800 dark:text-sky-300">{initials(student.name)}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{student.name}</p><p className="text-xs text-muted">{student.className} · {student.section}</p></div><Badge tone={student.attendance === "late" ? "amber" : student.attendance === "absent" ? "red" : "green"}>{student.attendance === "present" ? student.checkIn : student.attendance}</Badge></div>)}
          </div>
        </Card>
        <Card className="relative overflow-hidden bg-gradient-to-br from-[#064b9e] to-[#087daf] p-6 text-white">
          <div className="absolute -right-12 -top-14 h-48 w-48 rounded-full border border-white/10" /><div className="absolute -right-3 -top-5 h-32 w-32 rounded-full border border-white/10" />
          <div className="relative"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15"><TrendingUp size={19} /></span><p className="mt-7 text-xs font-semibold text-blue-100">A little momentum</p><p className="mt-2 font-display text-3xl font-semibold">30 days</p><p className="mt-2 max-w-[250px] text-sm leading-6 text-blue-100">Amara Patel is celebrating a month of showing up with commitment.</p><Link href="/achievements" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold hover:text-cyan-100">Celebrate consistency <ArrowRight size={14} /></Link></div>
        </Card>
      </section>
      <p className="mt-7 text-center font-quote text-sm italic text-slate-500 dark:text-slate-400">“Small habits create extraordinary achievements.”</p>
    </>
  );
}
