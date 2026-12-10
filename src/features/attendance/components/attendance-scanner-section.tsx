"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Check, CheckCircle2, Camera, CameraOff, RefreshCw, ShieldCheck, XCircle } from "lucide-react";
import { Html5Qrcode } from "html5-qrcode";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { students } from "@/lib/mock-data";
import type { Student } from "@/types/school";

type ScanResult = { status: "success" | "duplicate" | "invalid"; student?: Student; time: string };

export function AttendanceScannerSection() {
  const [cameraState, setCameraState] = useState<"starting" | "ready" | "unavailable">("starting");
  const [cameraError, setCameraError] = useState("");
  const [manualCode, setManualCode] = useState("");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [markedIds, setMarkedIds] = useState<string[]>([]);
  const onScanRef = useRef<(decoded: string) => void>(() => undefined);

  const markAttendance = useCallback((rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    const student = students.find((item) => item.rollNumber.toUpperCase() === code || item.id.toUpperCase() === code);
    const time = new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit" }).format(new Date());
    if (!student) {
      setResult({ status: "invalid", time });
      return;
    }
    if (markedIds.includes(student.id)) {
      setResult({ status: "duplicate", student, time });
      return;
    }
    setMarkedIds((current) => [...current, student.id]);
    setResult({ status: "success", student, time });
  }, [markedIds]);

  onScanRef.current = markAttendance;

  useEffect(() => {
    const scanner = new Html5Qrcode("attendance-qr-reader", { verbose: false });
    let active = true;
    scanner.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: { width: 240, height: 240 }, aspectRatio: 1 },
      (decodedText) => { if (active) onScanRef.current(decodedText); },
      () => undefined,
    ).then(() => {
      if (!active) {
        return scanner.stop().then(() => scanner.clear());
      }
      setCameraState("ready");
    }).catch((error: unknown) => {
      if (!active) return;
      setCameraState("unavailable");
      setCameraError(error instanceof Error ? error.message : "Camera access is not available. Use the student ID field instead.");
    });
    return () => {
      active = false;
      if (scanner.isScanning) {
        void scanner.stop().then(() => scanner.clear()).catch((error: unknown) => console.error("Could not stop the attendance camera cleanly.", error));
      }
    };
  }, []);

  const submitManual = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    markAttendance(manualCode);
    setManualCode("");
  };

  return (
    <>
      <PageHeading eyebrow="A warm welcome starts here" title="Scan your ID card." description="A quick, secure check-in gives teachers and families peace of mind." action={<Link href="/attendance" className="text-sm font-semibold text-brand hover:underline dark:text-sky-300">Back to roll call</Link>} />
      <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
        <Card className="overflow-hidden p-5 sm:p-7">
          <div className="flex items-center justify-between"><div><h2 className="font-display text-lg font-semibold">Campus arrival</h2><p className="mt-1 text-xs text-muted">Position the student ID inside the frame.</p></div><Badge tone={cameraState === "ready" ? "green" : cameraState === "starting" ? "blue" : "amber"}>{cameraState === "ready" ? "Camera ready" : cameraState === "starting" ? "Connecting" : "Manual check-in"}</Badge></div>
          <div className="relative mt-5 overflow-hidden rounded-2xl bg-slate-950">
            <div id="attendance-qr-reader" className="min-h-[330px] w-full [&_video]:h-[360px] [&_video]:w-full [&_video]:object-cover [&_img]:mx-auto" />
            {cameraState !== "ready" && <div className="pointer-events-none absolute inset-0 grid place-items-center bg-slate-950/40 text-center text-white"><div><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/10">{cameraState === "starting" ? <Camera size={24} /> : <CameraOff size={24} />}</span><p className="mt-3 text-sm font-semibold">{cameraState === "starting" ? "Opening camera…" : "Camera unavailable"}</p>{cameraError && <p className="mx-auto mt-2 max-w-xs text-xs text-slate-300">{cameraError}</p>}</div></div>}
            <div className="pointer-events-none absolute inset-0 grid place-items-center"><div className="h-56 w-56 rounded-3xl border-2 border-white/80 shadow-[0_0_0_999px_rgba(2,6,23,.18)]"><span className="block h-0.5 w-full animate-pulse bg-cyan-300" /></div></div>
          </div>
          <form onSubmit={submitManual} className="mt-4 flex gap-2"><input value={manualCode} onChange={(event) => setManualCode(event.target.value)} aria-label="Enter student ID manually" placeholder="Or enter student ID (e.g. SAS-1042)" className="h-11 min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-950" /><Button type="submit" variant="secondary"><Check size={15} /> Check in</Button></form>
          {cameraState === "unavailable" && <button onClick={() => window.location.reload()} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand dark:text-sky-300"><RefreshCw size={13} /> Try camera again</button>}
        </Card>
        <div className="space-y-5">
          {result ? <Card className={`overflow-hidden p-6 ${result.status === "success" ? "border-emerald-200 dark:border-emerald-900" : ""}`}>
            <div className={`grid h-12 w-12 place-items-center rounded-2xl ${result.status === "success" ? "scan-success-pulse bg-emerald-50 text-emerald-600 shadow-[0_0_26px_-8px_rgba(34,197,94,.6)] dark:bg-emerald-400/10 dark:text-emerald-300" : result.status === "duplicate" ? "bg-amber-50 text-amber-600 dark:bg-amber-400/10 dark:text-amber-300" : "bg-rose-50 text-rose-600 dark:bg-rose-400/10 dark:text-rose-300"}`}>{result.status === "success" ? <CheckCircle2 size={24} /> : <XCircle size={24} />}</div>
            <h2 className="mt-4 font-display text-xl font-semibold">{result.status === "success" ? "Attendance marked" : result.status === "duplicate" ? "Already marked today" : "Card not recognized"}</h2>
            <p className="mt-1 text-sm text-muted">{result.status === "success" ? "Welcome to school. We’re glad you’re here." : result.status === "duplicate" ? "This student already has an arrival record for today." : "Check the card or ask a school team member for help."}</p>
            {result.student && <div className="mt-5 rounded-2xl bg-slate-50 p-4 dark:bg-slate-900"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-blue-100 font-semibold text-brand dark:bg-blue-400/10 dark:text-sky-300">{result.student.name.split(" ").map((name) => name[0]).join("")}</span><div><p className="font-semibold">{result.student.name}</p><p className="text-xs text-muted">{result.student.className} · {result.student.section} · {result.student.rollNumber}</p></div></div><p className="mt-4 border-t border-slate-200 pt-3 text-xs text-muted dark:border-slate-700">Checked in at {result.time}</p></div>}
          </Card> : <Card className="flex min-h-[235px] flex-col items-center justify-center p-8 text-center"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-brand dark:bg-blue-400/10 dark:text-sky-300"><ShieldCheck size={25} /></span><h2 className="mt-4 font-display text-lg font-semibold">Ready to welcome a learner</h2><p className="mt-2 max-w-xs text-sm leading-6 text-muted">A green confirmation will appear here after a valid student ID is scanned.</p></Card>}
          <Card className="p-5"><h3 className="font-display text-sm font-semibold">Recent check-ins</h3><div className="mt-3 space-y-3">{markedIds.length ? markedIds.map((id) => { const student = students.find((item) => item.id === id); return student ? <div key={id} className="flex items-center justify-between text-xs"><span className="font-medium">{student.name}</span><Badge tone="green">Arrived</Badge></div> : null; }) : <p className="text-xs leading-5 text-muted">Your recent arrivals will appear here as students check in.</p>}</div></Card>
        </div>
      </div>
      <p className="mt-5 text-center text-xs text-muted">Camera permission is requested by your browser. Demo scans recognize IDs in the sample roster only.</p>
    </>
  );
}
