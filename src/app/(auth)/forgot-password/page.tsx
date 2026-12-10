"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  return <main className="grid min-h-screen place-items-center px-5"><div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-card dark:border-slate-800 dark:bg-slate-900"><Link href="/login" className="inline-flex items-center gap-2 text-xs font-semibold text-brand dark:text-sky-300"><ArrowLeft size={14} /> Back to sign in</Link><h1 className="mt-7 font-display text-2xl font-semibold">Reset your password</h1><p className="mt-2 text-sm leading-6 text-muted">Enter your school email to receive a secure reset link.</p>{submitted ? <p role="status" className="mt-6 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-800 dark:bg-blue-400/10 dark:text-blue-200">If this email belongs to an account, password reset instructions will be sent. Connect Supabase Auth to enable email delivery.</p> : <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} className="mt-6"><label className="text-xs font-semibold">School email<span className="mt-1.5 flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 dark:border-slate-700"><Mail size={15} className="text-slate-400" /><input type="email" required placeholder="name@school.edu" className="w-full bg-transparent text-sm outline-none" /></span></label><Button className="mt-5 w-full"><Send size={14} /> Send reset link</Button></form>}</div></main>;
}
