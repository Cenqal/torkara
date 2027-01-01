"use client";
import { createContext, useContext, type ReactNode } from "react";
import { useAdminSummaryLoader, type Loaded } from "@/lib/admin/hooks";
import type { AdminSummary } from "@/lib/admin/types";

const C = createContext<Loaded<AdminSummary> | null>(null);

/**
 * One summary for the whole Master Dashboard: Overview tiles, queue counts, sidebar badges and the stat tiles on Delivery,
 * Taxes, Revenue and Promotions all read it. The backend must derive each number from the same query as the matching list's tab count.
 */
export function AdminSummaryProvider({ children }: { children: ReactNode }) {
  const s = useAdminSummaryLoader();
  return <C.Provider value={s}>{children}</C.Provider>;
}
const none: Loaded<AdminSummary> = { state: "unconnected", data: null, error: null, reload: () => {} };
export const useAdminSummary = () => useContext(C) ?? none;
/** A count for display: the number when known, an em dash when unknown (never an invented zero). */
export const fmtCount = (n: number | undefined) => (n === undefined ? "—" : String(n));
