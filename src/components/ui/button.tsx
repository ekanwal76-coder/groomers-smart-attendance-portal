import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "dark" };

export function Button({ className, variant = "primary", ...props }: Props) {
  const variants = {
    primary: "bg-brand text-white hover:bg-blue-800 shadow-sm",
    secondary: "surface text-slate-700 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-800",
    ghost: "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
    dark: "bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950",
  };
  return <button className={cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-50", variants[variant], className)} {...props} />;
}
