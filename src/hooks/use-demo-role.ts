"use client";

import { useEffect, useState } from "react";
import type { SchoolRole } from "@/lib/permissions";

const roleLabels: Record<SchoolRole, string> = {
  super_admin: "Super Admin",
  school_admin: "School Admin",
  teacher: "Teacher",
  parent: "Parent",
  student: "Student",
};

const labelToRole: Record<string, SchoolRole> = {
  "Super Admin": "super_admin",
  "School Admin": "school_admin",
  Teacher: "teacher",
  Parent: "parent",
  Student: "student",
};

export function useDemoRole() {
  const [role, setRole] = useState<SchoolRole>("school_admin");

  useEffect(() => {
    const savedLabel = window.localStorage.getItem("groomers-demo-role");
    if (savedLabel && labelToRole[savedLabel]) setRole(labelToRole[savedLabel]);
  }, []);

  return { role, roleLabel: roleLabels[role] };
}
