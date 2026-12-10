import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Tone = "blue" | "green" | "amber" | "red" | "slate" | "gold";

const tones: Record<Tone, string> = {
  blue: "bg-blue-50 text-blue-700 ring-blue-600/10 dark:bg-blue-400/10 dark:text-blue-300 dark:ring-blue-300/20",
  green: "bg-green-50 text-green-700 ring-green-600/10 dark:bg-green-400/10 dark:text-green-300 dark:ring-green-300/20",
  amber: "bg-amber-50 text-amber-800 ring-amber-600/10 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-300/20",
  red: "bg-red-50 text-red-700 ring-red-600/10 dark:bg-red-400/10 dark:text-red-300 dark:ring-red-300/20",
  slate: "bg-slate-100 text-slate-600 ring-slate-500/10 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700",
  gold: "bg-amber-100 text-amber-900 ring-amber-500/20 dark:bg-amber-300/10 dark:text-amber-200 dark:ring-amber-200/20",
};

export function Badge({ tone = "slate", className, ...props }: HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset", tones[tone], className)} {...props} />;
}
