"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, KeyRound, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DemoLoginForm() {
  const router = useRouter();
  const [role, setRole] = useState("School Admin");
  return (
    <form onSubmit={(event) => { event.preventDefault(); window.localStorage.setItem("groomers-demo-role", role); router.push("/dashboard"); }} className="space-y-4">
      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">School email<span className="mt-1.5 flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 dark:border-slate-700"><Mail size={15} className="text-slate-400" /><input required type="email" placeholder="name@school.edu" className="w-full bg-transparent text-sm outline-none" /></span></label>
      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">Password<span className="mt-1.5 flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 dark:border-slate-700"><KeyRound size={15} className="text-slate-400" /><input required minLength={6} type="password" placeholder="Enter your password" className="w-full bg-transparent text-sm outline-none" /></span></label>
      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">Demo role<select value={role} onChange={(event) => setRole(event.target.value)} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-950"><option>Super Admin</option><option>School Admin</option><option>Teacher</option></select></label>
      <div className="flex justify-end"><Link href="/forgot-password" className="text-xs font-semibold text-brand hover:underline dark:text-sky-300">Forgot password?</Link></div>
      <Button type="submit" className="w-full">Continue as {role} <ArrowRight size={15} /></Button>
      <div className="flex items-start gap-2 rounded-xl bg-blue-50 p-3 text-[11px] leading-5 text-blue-800 dark:bg-blue-400/10 dark:text-blue-200"><ShieldCheck size={14} className="mt-0.5 shrink-0" /> Demo-only sign-in. Connect Supabase Auth and role policies before using real accounts.</div>
    </form>
  );
}
