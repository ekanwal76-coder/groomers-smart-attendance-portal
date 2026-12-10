"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity, BarChart3, Bell, BookOpenCheck, ChevronDown, ClipboardCheck,
  Command, CreditCard, LayoutDashboard, LogOut, Menu, Moon, Search,
  Settings2, ShieldCheck, Sparkles, Sun, Users, X, QrCode,
} from "lucide-react";
import { RouteTransition } from "@/components/motion/route-transition";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { cn, initials } from "@/lib/utils";
import { useTheme } from "@/hooks/use-theme";
import { useDemoRole } from "@/hooks/use-demo-role";
import { hasPermission, type Permission } from "@/lib/permissions";

const navigation = [
  { label: "Overview", items: [{ label: "Dashboard", href: "/dashboard", icon: LayoutDashboard }, { label: "Analytics", href: "/analytics", icon: BarChart3 }] },
  { label: "Daily operations", items: [{ label: "Attendance", href: "/attendance", icon: ClipboardCheck }, { label: "QR scanner", href: "/attendance/scan", icon: QrCode }, { label: "Parent alerts", href: "/parents", icon: Bell }] },
  { label: "School community", items: [{ label: "Students", href: "/students", icon: Users }, { label: "ID cards & QR", href: "/id-cards", icon: CreditCard }, { label: "Reports", href: "/reports", icon: BookOpenCheck }] },
  { label: "Engagement", items: [{ label: "Achievements", href: "/achievements", icon: Sparkles }, { label: "Activity logs", href: "/activity-logs", icon: Activity }] },
];

const titleByPath: Record<string, string> = Object.fromEntries(navigation.flatMap((group) => group.items.map((item) => [item.href, item.label])));
const routePermissions: Record<string, Permission> = {
  "/dashboard": "view_reports",
  "/attendance": "edit_attendance",
  "/attendance/scan": "scan_attendance",
  "/students": "manage_students",
  "/id-cards": "manage_students",
  "/reports": "view_reports",
  "/analytics": "view_reports",
  "/achievements": "view_reports",
  "/parents": "notify_parents",
  "/activity-logs": "manage_users",
};

export function PortalShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { dark, toggleTheme } = useTheme();
  const { role, roleLabel } = useDemoRole();
  const searchInput = useRef<HTMLInputElement>(null);
  const title = titleByPath[pathname] ?? (pathname === "/attendance/scan" ? "QR scanner" : "School portal");
  const requiredPermission = routePermissions[pathname];
  const isAllowed = !requiredPermission || hasPermission(role, requiredPermission);

  const search = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && event.currentTarget.value.trim()) router.push(`/students?search=${encodeURIComponent(event.currentTarget.value.trim())}`);
  };

  useEffect(() => {
    const handleShortcut = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInput.current?.focus();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const sidebar = useMemo(() => (
    <aside className="flex h-full flex-col border-r border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center gap-3 px-6 py-6">
        <Link href="/dashboard" className="flex min-w-0 flex-1 items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand text-white shadow-sm"><ShieldCheck size={21} /></span>
          <span className="min-w-0">
            <span className="block font-display text-base font-bold tracking-tight text-slate-950 dark:text-white">Groomers</span>
            <span className="block text-[11px] font-medium tracking-wide text-slate-500">SMART SCHOOL</span>
          </span>
        </Link>
        <button onClick={() => setSidebarOpen(false)} className="rounded-lg p-2 text-slate-500 md:hidden" aria-label="Close navigation"><X size={19} /></button>
      </div>
      <nav className="soft-scrollbar flex-1 space-y-6 overflow-y-auto px-3 pb-5" aria-label="Primary navigation">
        {navigation.map((group) => (
          <section key={group.label}>
            <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">{group.label}</p>
            <div className="space-y-1">
              {group.items.filter(({ href }) => !routePermissions[href] || hasPermission(role, routePermissions[href])).map(({ href, label, icon: Icon }) => {
                const active = pathname === href || (href === "/attendance" && pathname.startsWith("/attendance/"));
                return (
                  <Link key={href} href={href} onClick={() => setSidebarOpen(false)} aria-current={active ? "page" : undefined} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition", active ? "bg-blue-50 text-brand dark:bg-blue-400/10 dark:text-sky-300" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white")}>
                    <Icon size={17} strokeWidth={1.9} /><span>{label}</span>
                    {label === "Parent alerts" && <span className="ml-auto h-2 w-2 rounded-full bg-brand" aria-label="New alerts" />}
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </nav>
      <div className="m-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-brand dark:text-sky-300"><Sparkles size={15} /><span className="text-xs font-semibold">Every student matters</span></div>
        <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">Small habits create extraordinary achievements.</p>
      </div>
      <button onClick={() => { window.localStorage.removeItem("groomers-demo-role"); router.push("/login"); }} className="flex items-center gap-3 border-t border-slate-100 px-5 py-4 text-left hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-xs font-bold text-brand dark:bg-blue-400/10 dark:text-sky-300">{initials("Elena Vance")}</span>
        <span className="min-w-0 flex-1"><span className="block truncate text-xs font-semibold text-slate-800 dark:text-slate-100">Dr. Elena Vance</span><span className="block text-[11px] text-slate-500">{roleLabel} · Demo</span></span>
        <LogOut size={15} className="text-slate-400" />
      </button>
    </aside>
  ), [pathname, role, roleLabel, router]);

  return (
    <>
      <SmoothScroll />
      <div className="min-h-screen md:flex">
        {sidebarOpen && <button className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm md:hidden" aria-label="Close navigation backdrop" onClick={() => setSidebarOpen(false)} />}
        <div className={cn("fixed inset-y-0 left-0 z-50 w-[268px] -translate-x-full transition-transform duration-300 md:sticky md:top-0 md:z-20 md:h-screen md:translate-x-0", sidebarOpen && "translate-x-0")}>{sidebar}</div>
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85">
            <div className="mx-auto flex h-[72px] max-w-[1480px] items-center gap-4 px-4 sm:px-7 lg:px-10">
              <button onClick={() => setSidebarOpen(true)} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 md:hidden" aria-label="Open navigation"><Menu size={20} /></button>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Singapore campus <span className="px-1 text-slate-300">/</span> {title}</p>
                <p className="mt-0.5 truncate font-display text-sm font-semibold text-slate-900 dark:text-white">{title}</p>
              </div>
              <label className="hidden h-10 w-64 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:ring-2 focus-within:ring-brand/20 dark:border-slate-800 dark:bg-slate-900 lg:flex">
                <Search size={16} className="text-slate-400" />
                <input ref={searchInput} onKeyDown={search} aria-label="Search students" placeholder="Search students..." className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-slate-400" />
                <kbd className="flex items-center gap-0.5 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400 dark:border-slate-700 dark:bg-slate-800"><Command size={10} /> K</kbd>
              </label>
              <button onClick={toggleTheme} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900" aria-label="Toggle dark mode">{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
              <button onClick={() => router.push("/parents")} className="relative grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900" aria-label="Open parent alerts"><Bell size={17} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-brand" /></button>
              <button className="hidden items-center gap-1 rounded-xl px-2 py-2 text-xs font-semibold text-slate-600 sm:flex dark:text-slate-300" aria-label="School settings"><Settings2 size={16} /><ChevronDown size={13} /></button>
            </div>
          </header>
          <main className="mx-auto max-w-[1480px] px-4 py-7 sm:px-7 sm:py-9 lg:px-10">
            <RouteTransition>{isAllowed ? children : <section className="surface mx-auto max-w-xl rounded-2xl p-8 text-center"><ShieldCheck className="mx-auto text-brand dark:text-sky-300" /><h1 className="mt-4 font-display text-xl font-semibold">This view needs more access.</h1><p className="mt-2 text-sm leading-6 text-muted">Your selected demo role does not have permission to open this section. Switch to a School Admin demo role to explore it.</p><button onClick={() => router.push("/login")} className="mt-5 text-sm font-semibold text-brand hover:underline dark:text-sky-300">Choose another demo role</button></section>}</RouteTransition>
          </main>
          <footer className="mx-auto flex max-w-[1480px] items-center justify-between px-4 pb-8 text-[11px] text-slate-400 sm:px-7 lg:px-10">
            <span>Empowering education through innovation.</span><span>Designed for educators · Built for the future</span>
          </footer>
        </div>
      </div>
    </>
  );
}
