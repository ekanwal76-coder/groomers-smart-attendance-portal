import type { ActivityEvent, Student } from "@/types/school";

export const students: Student[] = [
  { id: "s-1042", name: "Maya Lin", guardian: "Grace Lin", rollNumber: "SAS-1042", className: "Grade 5", section: "A", dateOfBirth: "2015-03-14", phone: "+1 (555) 010-1024", address: "18 Orchard Road", attendance: "present", checkIn: "07:52 AM", streak: 18 },
  { id: "s-1187", name: "Noah Kim", guardian: "Daniel Kim", rollNumber: "SAS-1187", className: "Grade 5", section: "A", dateOfBirth: "2015-08-02", phone: "+1 (555) 010-1187", address: "22 River Valley Road", attendance: "late", checkIn: "08:11 AM", streak: 6 },
  { id: "s-1204", name: "Amara Patel", guardian: "Riya Patel", rollNumber: "SAS-1204", className: "Grade 5", section: "B", dateOfBirth: "2015-01-19", phone: "+1 (555) 010-1204", address: "6 Bukit Timah Road", attendance: "present", checkIn: "07:48 AM", streak: 30 },
  { id: "s-1326", name: "Leo Martinez", guardian: "Sofia Martinez", rollNumber: "SAS-1326", className: "Grade 4", section: "A", dateOfBirth: "2016-05-25", phone: "+1 (555) 010-1326", address: "11 Holland Avenue", attendance: "absent", checkIn: null, streak: 0 },
  { id: "s-1412", name: "Ava Chen", guardian: "Victor Chen", rollNumber: "SAS-1412", className: "Grade 4", section: "B", dateOfBirth: "2016-11-07", phone: "+1 (555) 010-1412", address: "9 Tanglin Road", attendance: "present", checkIn: "07:56 AM", streak: 12 },
  { id: "s-1560", name: "Ethan Brooks", guardian: "Morgan Brooks", rollNumber: "SAS-1560", className: "Grade 6", section: "A", dateOfBirth: "2014-06-11", phone: "+1 (555) 010-1560", address: "31 Clementi Road", attendance: "present", checkIn: "07:43 AM", streak: 23 },
];

export const activityEvents: ActivityEvent[] = [
  { id: "evt-1", time: "09:14 AM", actor: "Dr. Elena Vance", category: "Export", detail: "Exported daily roll call for 64 homerooms", terminal: "WEB-ADMIN-01" },
  { id: "evt-2", time: "08:42 AM", actor: "Ms. Ananya Kapoor", category: "Manual edit", detail: "Updated Noah Kim (SAS-1187) status to Excused", terminal: "ROOM-5A-IPAD" },
  { id: "evt-3", time: "07:52 AM", actor: "North Gate Scanner", category: "QR scan", detail: "Verified Maya Lin (SAS-1042); guardian notified", terminal: "KIOSK-NORTH-02" },
  { id: "evt-4", time: "07:30 AM", actor: "Dr. Elena Vance", category: "Sign-in", detail: "Signed in as School Admin", terminal: "WEB-ADMIN-01" },
];

export const attendanceTrend = [
  { day: "Mon", attendance: 94 },
  { day: "Tue", attendance: 97 },
  { day: "Wed", attendance: 95 },
  { day: "Thu", attendance: 98 },
  { day: "Fri", attendance: 96 },
  { day: "Mon", attendance: 99 },
  { day: "Tue", attendance: 97 },
];
