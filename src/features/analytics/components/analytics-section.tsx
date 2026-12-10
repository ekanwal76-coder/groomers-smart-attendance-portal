import { ArrowUpRight, Lightbulb, Sparkles } from "lucide-react";
import { AttendanceTrendChart } from "@/components/data/attendance-trend-chart";
import { ClassPerformanceChart } from "@/components/data/class-performance-chart";
import { PageHeading } from "@/components/layout/page-heading";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const insights = [
  { title: "Grade 5 attendance is leading", detail: "98% of learners were present this week, 2 points above the school average.", icon: Sparkles, tone: "text-brand bg-blue-50 dark:bg-blue-400/10 dark:text-sky-300" },
  { title: "Monday arrivals trend later", detail: "Arrival times shift 6 minutes later after the weekend. A gentle reminder may help.", icon: Lightbulb, tone: "text-amber-700 bg-amber-50 dark:bg-amber-400/10 dark:text-amber-300" },
];

export function AnalyticsSection() {
  return (
    <>
      <PageHeading eyebrow="Insights that inspire action" title="Numbers tell stories." description="Understand attendance patterns with the context to support every learner." action={<select aria-label="Analytics reporting period" className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"><option>This week</option><option>This month</option><option>This term</option></select>} />
      <section className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <Card className="p-5 sm:p-6"><div className="mb-4 flex items-start justify-between"><div><h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">School attendance trend</h2><p className="mt-1 text-xs text-muted">Daily attendance · this school week</p></div><Badge tone="green"><ArrowUpRight size={13} /> 1.8% this week</Badge></div><AttendanceTrendChart /></Card>
        <Card className="p-5 sm:p-6"><div className="mb-4"><h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">Class performance</h2><p className="mt-1 text-xs text-muted">Attendance by grade level</p></div><ClassPerformanceChart /></Card>
      </section>
      <section className="mt-5 grid gap-5 md:grid-cols-2">
        {insights.map(({ title, detail, icon: Icon, tone }, index) => <Reveal key={title} delay={index * 0.1}><Card className="flex gap-4 p-5"><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tone}`}><Icon size={18} /></span><div><h3 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h3><p className="mt-1.5 text-sm leading-6 text-muted">{detail}</p></div></Card></Reveal>)}
      </section>
      <p className="mt-6 text-center text-xs text-muted">Illustrative school data for the prototype. Connect Supabase to show your campus metrics.</p>
    </>
  );
}
