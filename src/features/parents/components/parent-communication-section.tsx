"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, MessageSquareText, Send } from "lucide-react";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { students } from "@/lib/mock-data";

const channels = [
  { label: "WhatsApp", icon: MessageCircle },
  { label: "SMS", icon: MessageSquareText },
];

export function ParentCommunicationSection() {
  const [channel, setChannel] = useState("WhatsApp");
  const [message, setMessage] = useState("Your child has safely arrived at school at 08:03 AM.");
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHeading eyebrow="Keeping parents connected" title="Reassurance, right on time." description="Share a thoughtful arrival update with the people who care most." action={<Badge tone="green"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Delivery services not connected</Badge>} />
      <div className="grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
        <Card className="p-5 sm:p-6"><h2 className="font-display text-base font-semibold">Compose a parent update</h2><p className="mt-1 text-xs text-muted">Preview messages here. SMS and WhatsApp require provider credentials before sending.</p>
          <div className="mt-5 grid grid-cols-2 gap-3">{channels.map(({ label, icon: ChannelIcon }) => <button key={label} onClick={() => setChannel(label)} className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold ${channel === label ? "border-brand bg-blue-50 text-brand dark:border-sky-700 dark:bg-sky-400/10 dark:text-sky-300" : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"}`}><ChannelIcon size={17} />{label}</button>)}</div>
          <label className="mt-5 block text-xs font-semibold">Student<select className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-950">{students.map((student) => <option key={student.id}>{student.name} · {student.rollNumber}</option>)}</select></label>
          <label className="mt-4 block text-xs font-semibold">Message<textarea value={message} onChange={(event) => { setMessage(event.target.value); setSent(false); }} rows={4} maxLength={240} className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-white p-3 text-sm leading-6 dark:border-slate-700 dark:bg-slate-950" /></label>
          <div className="mt-2 flex items-center justify-between text-[11px] text-muted"><span>Personal, clear, and reassuring.</span><span>{message.length}/240</span></div>
          <Button className="mt-5 w-full" onClick={() => setSent(true)} disabled={!message.trim()}><Send size={15} /> Preview {channel} notification</Button>
          {sent && <p role="status" className="mt-3 flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-300"><CheckCircle2 size={15} /> Preview prepared. It was not sent to a real contact.</p>}
        </Card>
        <Card className="h-fit overflow-hidden"><div className="border-b border-slate-100 p-5 dark:border-slate-800"><h2 className="font-display text-base font-semibold">Recent delivery activity</h2><p className="mt-1 text-xs text-muted">Example notifications · demo only</p></div><div className="divide-y divide-slate-100 dark:divide-slate-800">{[["08:03 AM", "Maya Lin", "Arrived safely at school", "Delivered"], ["07:56 AM", "Ava Chen", "Arrived safely at school", "Delivered"], ["Yesterday", "Amara Patel", "Perfect attendance milestone", "Delivered"]].map(([time, student, copy, status]) => <div key={student} className="flex gap-3 p-5"><span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"><MessageCircle size={15} /></span><div className="min-w-0 flex-1"><div className="flex justify-between gap-2"><p className="text-xs font-semibold">{student}</p><span className="text-[10px] text-muted">{time}</span></div><p className="mt-1 text-xs text-muted">{copy}</p></div><Badge tone="green">{status}</Badge></div>)}</div><div className="border-t border-slate-100 bg-slate-50 p-4 text-xs leading-5 text-muted dark:border-slate-800 dark:bg-slate-900">Production delivery needs an SMS/WhatsApp provider, verified parent contact preferences, consent records, and delivery webhooks.</div></Card>
      </div>
    </>
  );
}
