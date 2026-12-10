import Link from "next/link";
import { BadgeCheck, BookOpenCheck } from "lucide-react";
import { DemoLoginForm } from "@/features/auth/components/demo-login-form";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-[1fr_.85fr]">
      <section className="relative hidden overflow-hidden bg-gradient-to-br from-[#064b9e] via-[#086fb5] to-[#00a0d4] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-32 top-20 h-[560px] w-[560px] rounded-full border border-white/10" /><div className="absolute -right-12 top-40 h-[360px] w-[360px] rounded-full border border-white/10" />
        <Link href="/" className="relative flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/15"><BadgeCheck size={22} /></span><span className="font-display font-semibold">Groomers</span></Link>
        <div className="relative max-w-xl"><BookOpenCheck size={30} className="text-cyan-100" /><h1 className="mt-6 font-display text-5xl font-semibold leading-tight tracking-tight">A school day, thoughtfully connected.</h1><p className="mt-5 max-w-md text-base leading-7 text-blue-100">Simple tools that help educators focus on the moments that matter most: the people in their care.</p></div>
        <p className="relative text-xs text-blue-100">Every student matters. Learning today. Leading tomorrow.</p>
      </section>
      <section className="flex items-center justify-center px-5 py-12 sm:px-10"><div className="w-full max-w-[410px]"><Link href="/" className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-brand lg:hidden"><BadgeCheck size={20} /> Groomers</Link><p className="text-xs font-bold uppercase tracking-[.16em] text-brand dark:text-sky-300">Welcome back</p><h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">Sign in to your school.</h2><p className="mt-2 text-sm leading-6 text-muted">A calmer, clearer school day starts here.</p><div className="mt-7"><DemoLoginForm /></div><p className="mt-6 text-center text-xs text-muted">Need access? Contact your school administrator.</p></div></section>
    </main>
  );
}
