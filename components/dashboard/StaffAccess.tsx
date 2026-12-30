"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { STAFF_ROLES, STAFF_ROLE_INFO, canDo, canOpenSection, isStaffRole, seesSensitive, type StaffAction, type StaffRole } from "@/lib/staff-roles";

/** UI-level role view for the Master Dashboard. The real role comes from the staff account once the backend exists. */
interface Ctx { role: StaffRole; setRole: (r: StaffRole) => void; can: (a: StaffAction) => boolean; canSee: (slug: string) => boolean; sensitive: boolean }
const C = createContext<Ctx>({ role: "admin", setRole: () => {}, can: () => true, canSee: () => true, sensitive: true });
const KEY = "tk.staff-role-preview";

export function StaffAccessProvider({ children }: { children: ReactNode }) {
  const [role, set] = useState<StaffRole>("admin");
  useEffect(() => { try { const v = sessionStorage.getItem(KEY); if (isStaffRole(v)) set(v); } catch { /* ignore */ } }, []);
  const setRole = useCallback((r: StaffRole) => { set(r); try { sessionStorage.setItem(KEY, r); } catch { /* ignore */ } }, []);
  return <C.Provider value={{ role, setRole, can: (a) => canDo(role, a), canSee: (s) => canOpenSection(role, s), sensitive: seesSensitive(role) }}>{children}</C.Provider>;
}
export const useStaff = () => useContext(C);

/** Renders children only when the current role may perform the action. Hidden, not disabled. */
export function Gate({ action, children }: { action: StaffAction; children: ReactNode }) {
  return useStaff().can(action) ? <>{children}</> : null;
}

/** Review-only switch so the Master can see each predefined role's dashboard. Replaced by the assigned role on sign-in. */
export function RolePreview() {
  const { role, setRole } = useStaff();
  return (
    <label className="mt-3 block text-xs font-bold text-muted">Viewing as (review only)
      <select className="fld mt-1" value={role} onChange={(e) => isStaffRole(e.target.value) && setRole(e.target.value)}>
        {STAFF_ROLES.map((r) => <option key={r} value={r}>{STAFF_ROLE_INFO[r].label}</option>)}
      </select>
    </label>
  );
}
