"use client";
import { useAdminDetail } from "@/lib/admin/hooks";
import { adminService } from "@/lib/admin/services";
import type { ResourceKey, ResourceRecords } from "@/lib/admin/types";
import { dashHref } from "../nav";
import { useStaff } from "../StaffAccess";
import { RESOURCES } from "./defs";
import type { ResourceDef } from "./def";
import { RecordView } from "./RecordView";

/** Admin record page: GET /admin/{resource}/{reference}; actions gated by the staff role matrix (the server enforces it too). */
export function ResourceDetail<K extends ResourceKey>({ resource, reference }: { resource: K; reference: string }) {
  const def = RESOURCES[resource] as unknown as ResourceDef<ResourceRecords[K]>;
  const { can } = useStaff();
  return (
    <RecordView def={def} reference={reference} useData={() => useAdminDetail(resource, reference)} act={(a, b) => adminService(resource).act(reference, a, b)}
      back={{ href: dashHref("admin", def.slug), label: `Back to ${def.label.toLowerCase()}` }} allowed={(a) => !a.permission || can(a.permission)} />
  );
}
