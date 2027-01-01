"use client";
import { useAdminList } from "@/lib/admin/hooks";
import { adminService } from "@/lib/admin/services";
import type { ResourceKey, ResourceRecords } from "@/lib/admin/types";
import { dashHref } from "../nav";
import { useStaff } from "../StaffAccess";
import { RESOURCES } from "./defs";
import type { ResourceDef } from "./def";
import { ListView } from "./ListView";

export const detailHref = (key: ResourceKey, reference: string) => dashHref("admin", `${RESOURCES[key].slug}/view/${key}/${encodeURIComponent(reference)}`);

/** Admin list for one resource: GET /admin/{resource}. */
export function ResourceList<K extends ResourceKey>({ resource, initialTab, fixedFilters, bare }: { resource: K; initialTab?: string; fixedFilters?: Record<string, string>; bare?: boolean }) {
  const def = RESOURCES[resource] as unknown as ResourceDef<ResourceRecords[K]>;
  const { can } = useStaff();
  return (
    <ListView def={def} useData={(q) => useAdminList(resource, q)} detailHref={(r) => detailHref(resource, r)} exportCsv={can("export.csv") ? (q) => adminService(resource).exportCsv(q) : undefined}
      initialTab={initialTab} fixedFilters={fixedFilters} bare={bare} />
  );
}
