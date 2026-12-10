"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ResetPasswordPage() {
  const [saved, setSaved] = useState(false);
  return <main className="grid min-h-screen place-items-center px-5"><div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-card dark:border-slate-800 dark:bg-slate-900"><Link href="/login" className="inline-flex items-center gap-2 text-xs font-semibold text-brand dark:text-sky-300"><ArrowLeft size={14} /> Back to sign in</Link><h1 className="mt-7 font-display text-2xl font-semibold">Choose a new password</h1><p className="mt-2 text-sm leading-6 text-muted">Use at least 12 characters with a mix of letters and numbers.</p>{saved ? <p role="status" className="mt-6 rounded-xl bg-blue-50 p-4 text-sm text-blue-800 dark:bg-blue-400/10 dark:text-blue-200">Password updated in demo mode. Configure Supabase Auth to persist account changes.</p> : <form onSubmit={(event) => { event.preventDefault(); setSaved(true); }} className="mt-6 space-y-4"><label className="block text-xs font-semibold">New password<span className="mt-1.5 flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 dark:border-slate-700"><KeyRound size={15} className="text-slate-400" /><input type="password" minLength={12} required className="w-full bg-transparent text-sm outline-none" /></span></label><Button className="w-full">Update password</Button></form>}</div></main>;
}
