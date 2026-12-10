import { Flame, Medal, Sparkles, Trophy, Zap } from "lucide-react";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { students } from "@/lib/mock-data";
import { initials } from "@/lib/utils";

const awards = [
  { title: "Perfect Attendance", copy: "Showed up for every school day this month.", icon: Medal, tone: "text-amber-700 bg-amber-50 dark:bg-amber-400/10 dark:text-amber-300" },
  { title: "30 Day Streak", copy: "Built a wonderful daily learning habit.", icon: Flame, tone: "text-orange-700 bg-orange-50 dark:bg-orange-400/10 dark:text-orange-300" },
  { title: "Early Bird", copy: "Ready to learn before the first bell.", icon: Zap, tone: "text-blue-700 bg-blue-50 dark:bg-blue-400/10 dark:text-sky-300" },
];

export function AchievementSection() {
  const leaders = [...students].sort((a, b) => b.streak - a.streak);
  return (
    <>
      <PageHeading eyebrow="Celebrate consistency. Reward commitment." title="Progress worth celebrating." description="Recognition is most powerful when it makes every learner feel seen." action={<Badge tone="gold"><Sparkles size={13} /> Term 2 · 2026</Badge>} />
      <section className="grid gap-4 md:grid-cols-3">{awards.map(({ title, copy, icon: Icon, tone }) => <Card key={title} className="p-5 transition hover:-translate-y-0.5"><span className={`grid h-11 w-11 place-items-center rounded-2xl ${tone}`}><Icon size={20} /></span><h2 className="mt-4 font-display text-base font-semibold">{title}</h2><p className="mt-2 text-sm leading-6 text-muted">{copy}</p><p className="mt-4 text-xs font-semibold text-slate-500 dark:text-slate-400">Recognition is ready to be personalized</p></Card>)}</section>
      <Card className="mt-5 overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 p-5 dark:border-slate-800"><div><h2 className="font-display text-base font-semibold">Learner leaderboard</h2><p className="mt-1 text-xs text-muted">A friendly celebration of attendance consistency</p></div><Trophy className="text-amber-500" size={20} /></div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">{leaders.map((student, index) => <div key={student.id} className="flex items-center gap-4 px-5 py-4"><span className={`w-6 text-center font-display text-sm font-bold ${index === 0 ? "text-amber-500" : "text-slate-400"}`}>{String(index + 1).padStart(2, "0")}</span><span className="grid h-10 w-10 place-items-center rounded-full bg-blue-50 text-xs font-semibold text-brand dark:bg-slate-800 dark:text-sky-300">{initials(student.name)}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{student.name}</p><p className="text-xs text-muted">{student.className} · {student.section}</p></div><div className="hidden text-right sm:block"><p className="text-xs text-muted">Attendance score</p><p className="mt-1 text-sm font-semibold">{Math.min(100, 84 + student.streak)}%</p></div><Badge tone="gold"><Flame size={12} /> {student.streak} days</Badge></div>)}</div>
      </Card>
      <p className="mt-4 text-center text-xs text-muted">Use achievements to encourage growth, never to penalize students for circumstances beyond their control.</p>
    </>
  );
}
