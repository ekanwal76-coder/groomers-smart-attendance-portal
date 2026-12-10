"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Download, Printer, QrCode, Users } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { PageHeading } from "@/components/layout/page-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { students } from "@/lib/mock-data";
import { initials } from "@/lib/utils";
import type { Student } from "@/types/school";

function StudentIdCard({ student }: { student: Student }) {
  return (
    <article className="student-id-card relative w-full max-w-[500px] overflow-hidden rounded-[1.7rem] border border-slate-200 bg-white shadow-[0_24px_70px_-35px_rgba(15,23,42,.35)]">
      <div className="h-2.5 bg-gradient-to-r from-[#0057b8] via-[#0079cb] to-[#00aeef]" />
      <div className="relative overflow-hidden px-7 pb-6 pt-6">
        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border-[24px] border-blue-50/80" />
        <header className="relative flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand text-white"><span className="font-display text-lg font-bold">G</span></span><div><p className="font-display text-sm font-bold text-slate-950">GROOMERS</p><p className="text-[9px] font-semibold tracking-[.18em] text-slate-400">INTERNATIONAL SCHOOL</p></div><span className="ml-auto rounded-full bg-blue-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-brand">Student</span></header>
        <div className="relative mt-8 flex items-center gap-5">
          {student.photoUrl ? <Image src={student.photoUrl} alt={`${student.name} student portrait`} width={96} height={96} unoptimized className="h-24 w-24 shrink-0 rounded-[1.4rem] object-cover" /> : <div className="grid h-24 w-24 shrink-0 place-items-center rounded-[1.4rem] bg-gradient-to-br from-blue-100 to-cyan-100 font-display text-2xl font-semibold text-brand">{initials(student.name)}</div>}
          <div><h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950">{student.name}</h2><p className="mt-2 text-sm text-slate-500">{student.className} · Section {student.section}</p><p className="mt-2 font-mono text-xs font-semibold tracking-widest text-brand">{student.rollNumber}</p></div>
        </div>
        <div className="mt-7 flex items-end justify-between border-t border-slate-100 pt-5"><div><p className="text-[9px] font-bold uppercase tracking-[.14em] text-slate-400">School year</p><p className="mt-1 text-xs font-semibold text-slate-700">2026 — 2027</p><p className="mt-4 font-quote text-xs italic text-slate-500">Learning today. Leading tomorrow.</p></div><div className="rounded-xl border border-slate-100 p-2"><QRCodeSVG value={student.rollNumber} size={80} level="M" includeMargin /></div></div>
      </div>
    </article>
  );
}

export function IdCardSection() {
  const [selectedId, setSelectedId] = useState(students[0].id);
  const [bulk, setBulk] = useState(false);
  const student = useMemo(() => students.find((item) => item.id === selectedId) ?? students[0], [selectedId]);
  return (
    <>
      <PageHeading eyebrow="Belonging, made personal" title="Student ID cards." description="Create a school-ready card with each learner’s essential details and attendance QR." action={<div className="flex flex-wrap gap-2"><Button variant="secondary" onClick={() => setBulk((current) => !current)}><Users size={15} /> {bulk ? "Single card" : "Bulk cards"}</Button><Button variant="secondary" onClick={() => window.print()}><Printer size={15} /> Print</Button><Button onClick={() => window.print()}><Download size={15} /> Save as PDF</Button></div>} />
      <div className="grid items-start gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <Card className="p-5"><label className="text-xs font-semibold">Choose a learner<select value={selectedId} onChange={(event) => setSelectedId(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-950">{students.map((item) => <option key={item.id} value={item.id}>{item.name} · {item.rollNumber}</option>)}</select></label><div className="mt-5 rounded-2xl bg-slate-50 p-4 dark:bg-slate-900"><div className="flex items-center gap-2 text-brand dark:text-sky-300"><QrCode size={17} /><span className="text-xs font-semibold">Secure student QR</span></div><p className="mt-2 text-xs leading-5 text-muted">This prototype encodes the student’s demo roll number. Production cards should use a signed, non-sensitive identifier.</p></div><Button variant="secondary" className="mt-4 w-full" onClick={() => window.print()}><Printer size={15} /> Print selected card(s)</Button></Card>
        <div id="print-cards" className={`items-start gap-5 rounded-3xl bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-5 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 sm:p-9 print:bg-white ${bulk ? "grid sm:grid-cols-2" : "flex justify-center"}`}>
          {(bulk ? students : [student]).map((cardStudent) => <StudentIdCard key={cardStudent.id} student={cardStudent} />)}
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-muted">{bulk ? "Bulk preview includes all learners in this demo roster." : "Use your browser’s print dialog and choose “Save as PDF” for a downloadable card."}</p>
    </>
  );
}
