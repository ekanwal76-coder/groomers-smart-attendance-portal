"use client";

import { useMemo, useState } from "react";
import { Download, Search, ShieldCheck } from "lucide-react";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { activityEvents } from "@/lib/mock-data";
import { downloadCsv } from "@/lib/utils";

const categories = ["All events", "QR scan", "Manual edit", "Export", "Sign-in"];

export function ActivityLogSection() {
  const [category, setCategory] = useState("All events");
  const [query, setQuery] = useState("");
  const records = useMemo(() => activityEvents.filter((event) =>
    (category === "All events" || event.category === category)
    && `${event.actor} ${event.detail} ${event.terminal} ${event.category}`.toLowerCase().includes(query.toLowerCase())), [category, query]);
  const exportRows = [["Time", "Actor", "Category", "Details", "Terminal"], ...records.map((event) => [event.time, event.actor, event.category, event.detail, event.terminal])];
  return (
    <>
      <PageHeading eyebrow="Trust through transparency" title="Every action, accounted for." description="A clear audit trail of scans, attendance updates, exports, and sign-ins." action={<Button onClick={() => downloadCsv("school-activity-log.csv", exportRows)}><Download size={15} /> Export CSV</Button>} />
      <section className="mb-5 grid gap-4 sm:grid-cols-3">{[["Events today", "2,148", "Across campus"], ["Manual edits", "14", "Reviewed by school staff"], ["Security alerts", "0", "No action needed"]].map(([label, value, note]) => <Card key={label} className="p-5"><p className="text-xs font-medium text-muted">{label}</p><p className="mt-2 font-display text-2xl font-semibold">{value}</p><p className="mt-1 text-[11px] text-muted">{note}</p></Card>)}</section>
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 dark:border-slate-800 sm:p-5"><div className="flex flex-wrap gap-2">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${category === item ? "bg-brand text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"}`}>{item}</button>)}</div><label className="flex h-10 max-w-md items-center gap-2 rounded-xl border border-slate-200 px-3 dark:border-slate-700"><Search size={15} className="text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search audit events" placeholder="Search people, events, or terminals..." className="w-full bg-transparent text-xs outline-none" /></label><p className="text-[11px] text-muted" aria-live="polite">{records.length} of {activityEvents.length} sample events</p></div>
        <div className="soft-scrollbar overflow-x-auto"><table className="w-full min-w-[760px] text-left"><thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400 dark:bg-slate-900"><tr>{["Timestamp", "Actor", "Category", "Details", "Terminal"].map((item) => <th key={item} className="px-5 py-3">{item}</th>)}</tr></thead><tbody className="divide-y divide-slate-100 dark:divide-slate-800">{records.map((event) => <tr key={event.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50"><td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-muted">{event.time}</td><td className="px-5 py-4 text-sm font-medium">{event.actor}</td><td className="px-5 py-4"><Badge tone={event.category === "QR scan" ? "green" : event.category === "Manual edit" ? "amber" : event.category === "Export" ? "blue" : "slate"}>{event.category}</Badge></td><td className="px-5 py-4 text-sm text-muted">{event.detail}</td><td className="px-5 py-4 font-mono text-[10px] text-muted">{event.terminal}</td></tr>)}</tbody></table>
          {!records.length && <div className="px-5 py-12 text-center"><ShieldCheck className="mx-auto mb-2 text-slate-300" /><p className="text-sm font-semibold">No events match these filters.</p><p className="mt-1 text-xs text-muted">Choose another category or search term.</p></div>}
        </div>
      </Card>
      <p className="mt-4 text-center text-xs text-muted">Example audit entries only. Production audit events should be immutable, timestamped server-side, and protected by database policies.</p>
    </>
  );
}
