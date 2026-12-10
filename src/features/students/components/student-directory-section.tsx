"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Download, Pencil, Plus, Search, Upload, Users, X } from "lucide-react";
import readXlsxFile from "read-excel-file/browser";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { students as initialStudents } from "@/lib/mock-data";
import { downloadCsv, initials, safeImageUrl } from "@/lib/utils";
import type { Student } from "@/types/school";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { parseCsv } from "@/lib/parse-csv";

export function StudentDirectorySection() {
  const [roster, setRoster] = useState(initialStudents);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query);
  const [grade, setGrade] = useState("All grades");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);
  const [notice, setNotice] = useState("");
  const [noticeError, setNoticeError] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const searchTerm = new URLSearchParams(window.location.search).get("search");
    if (searchTerm) setQuery(searchTerm);
  }, []);
  const visible = useMemo(() => roster.filter((student) => {
    const matchesText = `${student.name} ${student.guardian} ${student.rollNumber} ${student.className}`.toLowerCase().includes(debouncedQuery.toLowerCase());
    return matchesText && (grade === "All grades" || student.className === grade);
  }), [debouncedQuery, grade, roster]);

  const saveStudent = (formData: FormData) => {
    const name = String(formData.get("name") ?? "").trim();
    const guardian = String(formData.get("guardian") ?? "").trim();
    const className = String(formData.get("className") ?? "Grade 5");
    if (!name || !guardian) return;
    const dateOfBirth = String(formData.get("dateOfBirth") ?? "");
    const photoUrlInput = String(formData.get("photoUrl") ?? "").trim();
    const photoUrl = safeImageUrl(photoUrlInput);
    const phone = String(formData.get("phone") ?? "").trim() || "Not provided";
    const address = String(formData.get("address") ?? "").trim();
    if (photoUrlInput && !photoUrl) {
      setNoticeError(true);
      setNotice("Student photos need a valid HTTPS image URL.");
      return;
    }
    if (editing) {
      setRoster((current) => current.map((student) => student.id === editing.id ? { ...student, name, guardian, className, dateOfBirth, photoUrl, phone, address } : student));
      setNoticeError(false);
      setNotice(`${name}’s student record was updated in this demo roster.`);
      setEditing(null);
      setShowForm(false);
      return;
    }
    const student: Student = {
      id: `s-${Date.now()}`, name, guardian, rollNumber: `SAS-${String(Date.now()).slice(-4)}`,
      className, section: "A", dateOfBirth, photoUrl, phone, address, attendance: "present", checkIn: "Just added", streak: 0,
    };
    setRoster((current) => [student, ...current]);
    setShowForm(false);
    setNoticeError(false);
    setNotice(`${name} was added to this demo roster.`);
  };

  const importSpreadsheet = async (file?: File) => {
    if (!file) return;
    try {
      let rows: string[][];
      if (file.name.toLowerCase().endsWith(".csv")) {
        rows = parseCsv(await file.text());
      } else {
        const workbook = await readXlsxFile(file);
        const firstSheet = workbook[0]?.data;
        if (!firstSheet) {
          setNoticeError(true);
          setNotice("The selected workbook has no readable sheet.");
          return;
        }
        rows = firstSheet.map((row) => row.map((cell) => cell instanceof Date ? cell.toISOString().slice(0, 10) : String(cell ?? "").trim()));
      }
      const headings = (rows[0] ?? []).map((value) => value.toLowerCase());
      const column = (name: string, fallback: number) => {
        const index = headings.findIndex((heading) => heading === name || heading === `${name} name`);
        return index >= 0 ? index : fallback;
      };
      const valueAt = (row: string[], index: number) => (row[index] ?? "").trim();
      const imported: Student[] = [];
      let invalidPhotoCount = 0;
      rows.slice(1).forEach((row, index) => {
        const name = valueAt(row, column("name", 0));
        const rollNumber = valueAt(row, column("roll number", 2));
        if (!name || !rollNumber) return;
        const photoUrlInput = valueAt(row, column("photo url", 8));
        const photoUrl = safeImageUrl(photoUrlInput);
        if (photoUrlInput && !photoUrl) invalidPhotoCount += 1;
        const student: Student = {
          id: `import-${Date.now()}-${index}`,
          name,
          guardian: valueAt(row, column("guardian", 1)) || "Not provided",
          rollNumber,
          className: valueAt(row, column("class", 3)) || "Grade 5",
          section: valueAt(row, column("section", 4)) || "A",
          phone: valueAt(row, column("phone", 5)) || "Not provided",
          dateOfBirth: valueAt(row, column("date of birth", 6)),
          address: valueAt(row, column("address", 7)),
          photoUrl,
          attendance: "absent",
          checkIn: null,
          streak: 0,
        };
        imported.push(student);
      });
      const existingRollNumbers = new Set(roster.map((student) => student.rollNumber.toLowerCase()));
      const uniqueStudents = imported.filter((student) => {
        const normalizedRollNumber = student.rollNumber.toLowerCase();
        if (existingRollNumbers.has(normalizedRollNumber)) return false;
        existingRollNumbers.add(normalizedRollNumber);
        return true;
      });
      setRoster((current) => [...uniqueStudents, ...current]);
      setNoticeError(false);
      setNotice(`${uniqueStudents.length} learner${uniqueStudents.length === 1 ? "" : "s"} imported. Rows without a name or roll number and duplicate roll numbers were skipped.${invalidPhotoCount ? ` ${invalidPhotoCount} invalid photo URL${invalidPhotoCount === 1 ? " was" : "s were"} omitted.` : ""}`);
    } catch (error) {
      setNoticeError(true);
      setNotice(error instanceof Error ? `Could not read the spreadsheet: ${error.message}` : "Could not read the selected spreadsheet.");
    } finally {
      if (fileInput.current) fileInput.current.value = "";
    }
  };

  return (
    <>
      <PageHeading eyebrow="Every learner, in one place" title="Student directory" description="Keep student details close, so every teacher can offer a more personal welcome." action={<Button onClick={() => { setEditing(null); setShowForm(true); }}><Plus size={16} /> Add student</Button>} />
      {notice && <div role="status" className={`mb-4 flex items-center justify-between rounded-xl px-4 py-3 text-sm ${noticeError ? "bg-rose-50 text-rose-800 dark:bg-rose-400/10 dark:text-rose-200" : "bg-emerald-50 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200"}`}>{notice}<button onClick={() => setNotice("")} aria-label="Dismiss message"><X size={15} /></button></div>}
      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 dark:border-slate-800 sm:p-5">
          <label className="flex h-10 min-w-[220px] flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3 dark:border-slate-700 sm:max-w-sm"><Search size={16} className="text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search students" placeholder="Search name, roll number..." className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" /></label>
          <div className="flex flex-wrap items-center gap-2">
            <select value={grade} onChange={(event) => setGrade(event.target.value)} aria-label="Filter by grade" className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium dark:border-slate-700 dark:bg-slate-900"><option>All grades</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option></select>
            <input ref={fileInput} type="file" accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" className="hidden" onChange={(event) => void importSpreadsheet(event.target.files?.[0])} />
            <Button variant="secondary" className="min-h-10 px-3 text-xs" onClick={() => fileInput.current?.click()}><Upload size={15} /> Import Excel</Button>
            <Button variant="secondary" className="min-h-10 px-3 text-xs" onClick={() => downloadCsv("student-directory.csv", [["Name", "Guardian", "Roll number", "Class", "Section", "Phone", "Date of birth", "Address", "Photo URL"], ...visible.map((student) => [student.name, student.guardian, student.rollNumber, student.className, student.section, student.phone, student.dateOfBirth ?? "", student.address ?? "", student.photoUrl ?? ""])])}><Download size={15} /> Export</Button>
          </div>
        </div>
        <div className="soft-scrollbar overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:bg-slate-900"><tr>{["Student", "Roll number", "Class", "Guardian", "Attendance", ""].map((heading) => <th key={heading} className="px-5 py-3 font-semibold">{heading}</th>)}</tr></thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {visible.map((student) => <tr key={student.id} className="transition hover:bg-slate-50/80 dark:hover:bg-slate-900/60">
                <td className="px-5 py-3.5"><div className="flex items-center gap-3">{student.photoUrl ? <Image src={student.photoUrl} alt="" width={36} height={36} unoptimized className="h-9 w-9 rounded-full object-cover" /> : <span className="grid h-9 w-9 place-items-center rounded-full bg-blue-50 text-xs font-semibold text-brand dark:bg-slate-800 dark:text-sky-300">{initials(student.name)}</span>}<div><p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{student.name}</p><p className="text-xs text-muted">{student.phone} · DOB {student.dateOfBirth || "not set"}</p></div></div></td>
                <td className="px-5 py-3.5 font-mono text-xs text-slate-600 dark:text-slate-300">{student.rollNumber}</td>
                <td className="px-5 py-3.5 text-sm text-slate-600 dark:text-slate-300">{student.className} · {student.section}</td>
                <td className="px-5 py-3.5 text-sm text-slate-600 dark:text-slate-300">{student.guardian}</td>
                <td className="px-5 py-3.5"><Badge tone={student.attendance === "present" ? "green" : student.attendance === "late" ? "amber" : "slate"}>{student.attendance}</Badge></td>
                <td className="px-5 py-3.5 text-right"><div className="flex items-center justify-end gap-3"><button onClick={() => { setEditing(student); setShowForm(true); }} className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline dark:text-sky-300"><Pencil size={12} /> Edit</button><button onClick={() => { setRoster((current) => current.filter((entry) => entry.id !== student.id)); setNoticeError(false); setNotice(`${student.name} was removed from this demo roster.`); }} className="text-xs font-medium text-slate-400 hover:text-red-600">Remove</button></div></td>
              </tr>)}
              {!visible.length && <tr><td colSpan={6} className="px-5 py-12 text-center"><Users className="mx-auto mb-2 text-slate-300" /><p className="text-sm font-medium text-slate-600 dark:text-slate-300">No students match this view.</p><p className="mt-1 text-xs text-muted">Try another search or grade.</p></td></tr>}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-100 px-5 py-3 text-xs text-muted dark:border-slate-800">Showing {visible.length} of {roster.length} learners · demo roster</div>
      </Card>
      {showForm && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4 backdrop-blur-sm"><form action={saveStudent} className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-display text-lg font-semibold">{editing ? "Update student details" : "Welcome a new learner"}</h2><p className="mt-1 text-xs text-muted">Changes apply to this demo roster only.</p></div><button type="button" onClick={() => { setShowForm(false); setEditing(null); }} aria-label="Close form"><X size={18} /></button></div><div className="grid gap-3 sm:grid-cols-2"><label className="block text-xs font-semibold">Student name<input required name="name" defaultValue={editing?.name} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm dark:border-slate-700 dark:bg-slate-950" /></label><label className="block text-xs font-semibold">Parent / guardian<input required name="guardian" defaultValue={editing?.guardian} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm dark:border-slate-700 dark:bg-slate-950" /></label><label className="block text-xs font-semibold">Class<select name="className" defaultValue={editing?.className ?? "Grade 5"} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-950"><option>Grade 5</option><option>Grade 4</option><option>Grade 6</option></select></label><label className="block text-xs font-semibold">Date of birth<input type="date" name="dateOfBirth" defaultValue={editing?.dateOfBirth} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm dark:border-slate-700 dark:bg-slate-950" /></label><label className="block text-xs font-semibold">Parent phone<input type="tel" name="phone" defaultValue={editing?.phone} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm dark:border-slate-700 dark:bg-slate-950" /></label><label className="block text-xs font-semibold">Home address<input name="address" defaultValue={editing?.address} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm dark:border-slate-700 dark:bg-slate-950" /></label><label className="block text-xs font-semibold sm:col-span-2">Photo URL (optional)<input type="url" name="photoUrl" defaultValue={editing?.photoUrl} placeholder="https://school.example/student.jpg" className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm dark:border-slate-700 dark:bg-slate-950" /></label></div><div className="mt-6 flex justify-end gap-2"><Button type="button" variant="secondary" onClick={() => { setShowForm(false); setEditing(null); }}>Cancel</Button><Button type="submit">{editing ? "Save changes" : "Add student"}</Button></div></form></div>}
      <p className="mt-4 text-xs text-muted">Import .xlsx or .csv files with columns: Name, Guardian, Roll number, Class, Section, Phone, Date of Birth, Address, Photo URL.</p>
    </>
  );
}
