"use client";
import { createContext, useContext, type ReactNode } from "react";
import { canDo, canOpenSection, seesSensitive, type StaffAction, type StaffRole } from "@/lib/staff-roles";

/** UI-level role view for the Master Dashboard. The real role comes from the staff account once the backend exists. */
interface Ctx { role: StaffRole; can: (a: StaffAction) => boolean; canSee: (slug: string) => boolean; sensitive: boolean }
const C = createContext<Ctx>({ role: "admin", can: () => true, canSee: () => true, sensitive: true });

/** `role` is the signed-in staff member's role. Until accounts exist the Master Dashboard opens as Full admin; the backend supplies the real role. */
export function StaffAccessProvider({ role = "admin", children }: { role?: StaffRole; children: ReactNode }) {
  return <C.Provider value={{ role, can: (a) => canDo(role, a), canSee: (s) => canOpenSection(role, s), sensitive: seesSensitive(role) }}>{children}</C.Provider>;
}
export const useStaff = () => useContext(C);

/** Renders children only when the current role may perform the action. Hidden, not disabled. */
export function Gate({ action, children }: { action: StaffAction; children: ReactNode }) {
  return useStaff().can(action) ? <>{children}</> : null;
}
