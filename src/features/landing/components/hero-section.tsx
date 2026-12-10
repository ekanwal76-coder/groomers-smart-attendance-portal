"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowDown, ArrowRight, BadgeCheck, BookOpenCheck, ScanLine, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SmoothScroll } from "@/components/motion/smooth-scroll";

const highlights = [
  { icon: ScanLine, value: "One scan", label: "A safer arrival" },
  { icon: BookOpenCheck, value: "One view", label: "A clearer school day" },
  { icon: BadgeCheck, value: "Every student", label: "Always in focus" },
];

export function HeroSection() {
  const scene = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!scene.current || reduceMotion) return;
    const context = gsap.context(() => {
      gsap.to(".orbit-one", { y: -16, x: 8, duration: 4.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".orbit-two", { y: 13, x: -7, duration: 5.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".orbit-three", { y: -10, duration: 3.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, scene);
    return () => context.revert();
  }, [reduceMotion]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f8fafc] dark:bg-[#020617]">
      <SmoothScroll />
      <div className="dashboard-grid pointer-events-none absolute inset-x-0 top-0 h-[760px] opacity-70" />
      <div className="pointer-events-none absolute -right-36 -top-32 h-[620px] w-[620px] rounded-full bg-sky-200/50 blur-[120px] dark:bg-sky-900/20" />
      <div className="pointer-events-none absolute -left-48 top-[32rem] h-[460px] w-[460px] rounded-full bg-blue-100/70 blur-[110px] dark:bg-blue-950/30" />
      <header className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8 lg:px-14">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand text-white"><BadgeCheck size={21} /></span>
          <span><span className="block font-display text-sm font-bold text-slate-950 dark:text-white">Groomers</span><span className="block text-[10px] font-semibold tracking-[.14em] text-slate-400">SMART SCHOOL</span></span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex dark:text-slate-300">
          <a href="#approach" className="hover:text-brand">Our approach</a><a href="#impact" className="hover:text-brand">Impact</a><Link href="/login" className="hover:text-brand">For educators</Link>
        </nav>
        <Link href="/login" className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand dark:bg-white dark:text-slate-950">Sign in <ArrowRight size={14} /></Link>
      </header>

      <section ref={scene} className="relative z-10 mx-auto grid min-h-[calc(100vh-80px)] max-w-[1440px] items-center gap-12 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:px-14 lg:pb-24 lg:pt-8">
        <div className="max-w-[680px]">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-brand shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-sky-300">
            <Sparkles size={14} /> Thoughtful technology for thriving school communities
          </motion.div>
          <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .08 }} className="font-display text-[clamp(3.2rem,7.6vw,6.65rem)] font-semibold leading-[.99] tracking-[-.065em] text-slate-950 dark:text-white">
            Every scan counts.<br /><span className="bg-gradient-to-r from-brand via-blue-600 to-cyan-500 bg-clip-text text-transparent">Every student</span><br />matters.
          </motion.h1>
          <motion.p initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .18 }} className="mt-7 max-w-[560px] text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 dark:text-slate-300">
            A more human way to care for the school day. Make attendance effortless, keep families connected, and give every learner the support to thrive.
          </motion.p>
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .28 }} className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/dashboard" className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800">Explore the portal <ArrowRight size={16} /></Link>
            <a href="#approach" className="inline-flex h-12 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-900">Discover our approach <ArrowDown size={15} /></a>
          </motion.div>
          <p className="mt-10 font-quote text-lg italic text-slate-500 dark:text-slate-400">“Education begins with engagement.”</p>
        </div>

        <div className="relative mx-auto w-full max-w-[590px]" aria-label="Illustration of a connected school community">
          <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-blue-200/70 via-white to-cyan-100/80 blur-2xl dark:from-blue-900/30 dark:via-slate-950 dark:to-cyan-900/20" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/80 p-5 shadow-[0_35px_90px_-40px_rgba(0,55,120,.35)] backdrop-blur-xl sm:p-7 dark:border-slate-700/70 dark:bg-slate-900/80">
            <div className="flex items-center justify-between">
              <div><p className="text-xs font-medium text-slate-500">Tuesday, school day</p><p className="mt-1 font-display text-lg font-semibold text-slate-950 dark:text-white">A great start, together.</p></div>
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Campus active</span>
            </div>
            <div className="mt-7 rounded-2xl bg-gradient-to-br from-[#0757b8] to-[#078dcc] p-5 text-white sm:p-6">
              <div className="flex items-start justify-between"><div><p className="text-xs text-blue-100">Today’s attendance</p><p className="mt-2 font-display text-4xl font-semibold">97.8<span className="text-2xl">%</span></p></div><div className="rounded-xl bg-white/15 p-2.5"><ScanLine size={21} /></div></div>
              <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/20"><div className="h-full w-[78%] rounded-full bg-white" /></div>
              <p className="mt-2 text-[10px] text-blue-100">1,426 of 1,458 learners welcomed in</p>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {highlights.map(({ icon: Icon, value, label }, index) => <div key={label} className="rounded-2xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-950"><span className={`mb-3 grid h-8 w-8 place-items-center rounded-xl ${index === 0 ? "bg-blue-50 text-brand dark:bg-blue-400/10 dark:text-sky-300" : index === 1 ? "bg-cyan-50 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300" : "bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300"}`}><Icon size={16} /></span><p className="text-xs font-semibold text-slate-900 dark:text-white">{value}</p><p className="mt-1 text-[10px] leading-4 text-slate-500">{label}</p></div>)}
            </div>
            <div className="orbit-one absolute -right-4 top-[27%] grid h-12 w-12 place-items-center rounded-2xl border border-white/80 bg-white text-brand shadow-soft dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300"><BadgeCheck size={21} /></div>
            <div className="orbit-two absolute -left-4 top-[57%] grid h-11 w-11 place-items-center rounded-2xl border border-white/80 bg-white text-cyan-600 shadow-soft dark:border-slate-700 dark:bg-slate-800 dark:text-cyan-300"><BookOpenCheck size={19} /></div>
            <span className="orbit-three absolute right-[17%] top-[15%] h-3 w-3 rounded-full bg-amber-400 shadow-[0_0_22px_4px_rgba(251,191,36,.4)]" />
          </div>
        </div>
      </section>

      <section id="approach" className="relative z-10 mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-14">
        <div className="grid gap-5 rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 sm:grid-cols-3 sm:p-8 dark:border-slate-800 dark:bg-slate-900/70">
          {[
            ["01", "Presence with purpose", "A simple, welcoming arrival experience gives educators more time for what matters."],
            ["02", "Insight with empathy", "Clear patterns help school teams reach out early and support learners with care."],
            ["03", "A community connected", "Families feel reassured and included in the moments that shape each school day."],
          ].map(([number, title, copy]) => <div key={number} className="border-b border-slate-100 pb-5 last:border-0 last:pb-0 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6 sm:last:border-0 dark:border-slate-800"><p className="font-display text-xs font-bold tracking-widest text-brand dark:text-sky-300">{number}</p><h2 className="mt-3 font-display text-lg font-semibold text-slate-950 dark:text-white">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{copy}</p></div>)}
        </div>
      </section>
      <footer id="impact" className="relative z-10 border-t border-slate-200/70 px-5 py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">Learning today. Leading tomorrow. <span className="mx-2 text-slate-300">·</span> Groomers Smart School</footer>
    </main>
  );
}
