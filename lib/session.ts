"use client";
import { usePathname } from "next/navigation";

/**
 * Who is looking at the page.
 * There is no sign-in yet, so this is read from the dashboard being viewed: the individual, merchant,
 * distributor and admin dashboards each show their own account type. Anywhere else the visitor counts as logged out.
 * When accounts exist, replace the body of `useViewer` with the real session (account type and `logoUrl` from the server).
 */
export type ViewerKind = "guest" | "individual" | "merchant" | "distributor" | "admin";
export interface Viewer { kind: ViewerKind; logoUrl?: string; /** First name (individual), business name (merchant, distributor) or "Admin". Comes from the account once sign-in exists. */ displayName?: string }

export function useViewer(): Viewer {
  const path = usePathname() ?? "";
  const m = /^\/dashboard\/(buyer|merchant|distributor|admin)(\/|$)/.exec(path);
  if (!m) return { kind: "guest" };
  const k = m[1];
  if (k === "admin") return { kind: "admin", displayName: "Admin" };
  return { kind: k === "buyer" ? "individual" : (k as ViewerKind) };
}
