import type { ReactNode } from "react";
import type { ResourceKey, ResourceRecords } from "@/lib/admin/types";
import type { StaffAction } from "@/lib/staff-roles";
import type { FormField } from "./kit";

export interface Column<R> {
  label: string;
  /** API sort key. Without it the column is not sortable. */
  sort?: string;
  cell: (r: R) => ReactNode;
}
export interface ActionDef<R> {
  /** Action key in POST /admin/{resource}/{reference}/actions/{key}. */
  key: string; label: string; tone?: "spark" | "outline" | "danger";
  /** Staff role rule (admin dashboard only). Account dashboards omit it: the server checks the owner of the record. */
  permission?: StaffAction;
  /** UI hint for which states show the button. The server's `allowedActions` is authoritative. */
  when?: (r: R) => boolean;
  title: string; text?: string; confirmLabel?: string;
  reason: "required" | "optional" | "none";
  fields?: readonly FormField[];
}
export interface FilterDef { key: string; label: string; options: readonly (readonly [value: string, label: string])[] }
export interface ResourceDef<R> {
  label: string;
  /** Dashboard section slug the resource lives on, for detail links. */
  slug: string;
  searchPlaceholder?: string;
  tabs?: readonly (readonly [key: string, label: string])[];
  filters?: readonly FilterDef[];
  columns: readonly Column<R>[];
  defaultSort?: { sort: string; dir: "asc" | "desc" };
  empty: { icon?: string; title: string; text?: string };
  /** Fields shown on the detail page. */
  detail?: (r: R) => readonly (readonly [label: string, value: ReactNode])[];
  actions?: readonly ActionDef<R>[];
  /** Permission needed to export the current list as CSV. */
  exportable?: boolean;
  min?: number;
}
export type Defs = { [K in ResourceKey]: ResourceDef<ResourceRecords[K]> };
