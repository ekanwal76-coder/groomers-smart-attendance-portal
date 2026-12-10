import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/motion/animated-counter";

type Props = {
  label: string;
  value: number;
  suffix?: string;
  change: string;
  trend?: "up" | "down";
  icon: LucideIcon;
  iconTone?: string;
};

export function StatCard({ label, value, suffix = "", change, trend = "up", icon: Icon, iconTone = "text-brand" }: Props) {
  const Trend = trend === "up" ? ArrowUpRight : ArrowDownRight;
  return (
    <Card className="p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-soft sm:p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted">{label}</p>
          <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">
            <AnimatedCounter value={value} suffix={suffix} />
          </p>
        </div>
        <span className={`grid h-11 w-11 place-items-center rounded-2xl bg-slate-50 dark:bg-slate-800 ${iconTone}`}><Icon size={20} /></span>
      </div>
      <p className="mt-4 flex items-center gap-1 text-xs text-muted">
        <Trend size={14} className={trend === "up" ? "text-emerald-500" : "text-rose-500"} />
        <span className={trend === "up" ? "font-semibold text-emerald-600 dark:text-emerald-400" : "font-semibold text-rose-600 dark:text-rose-400"}>{change}</span>
        <span>vs. last week</span>
      </p>
    </Card>
  );
}
