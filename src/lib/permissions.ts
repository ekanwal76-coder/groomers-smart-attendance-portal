export type SchoolRole = "super_admin" | "school_admin" | "teacher" | "parent" | "student";
export type Permission = "manage_schools" | "manage_students" | "edit_attendance" | "view_reports" | "manage_users" | "notify_parents" | "scan_attendance";

const rolePermissions: Record<SchoolRole, Permission[]> = {
  super_admin: ["manage_schools", "manage_students", "edit_attendance", "view_reports", "manage_users", "notify_parents", "scan_attendance"],
  school_admin: ["manage_students", "edit_attendance", "view_reports", "manage_users", "notify_parents", "scan_attendance"],
  teacher: ["edit_attendance", "view_reports", "notify_parents", "scan_attendance"],
  parent: [],
  student: [],
};

export function hasPermission(role: SchoolRole, permission: Permission) {
  return rolePermissions[role].includes(permission);
}
