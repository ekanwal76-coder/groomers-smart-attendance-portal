export type AttendanceStatus = "present" | "late" | "absent" | "excused";

export type Student = {
  id: string;
  name: string;
  guardian: string;
  rollNumber: string;
  className: string;
  section: string;
  dateOfBirth?: string;
  photoUrl?: string;
  phone: string;
  address?: string;
  attendance: AttendanceStatus;
  checkIn: string | null;
  streak: number;
};

export type ActivityEvent = {
  id: string;
  time: string;
  actor: string;
  category: "QR scan" | "Manual edit" | "Export" | "Sign-in";
  detail: string;
  terminal: string;
};
