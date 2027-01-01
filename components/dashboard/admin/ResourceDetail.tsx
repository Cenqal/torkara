"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useToast } from "@/components/ui/Toast";
import { useAdminDetail } from "@/lib/admin/hooks";
import { adminService } from "@/lib/admin/services";
import type { ResourceKey, ResourceRecords } from "@/lib/admin/types";
import { dashHref } from "../nav";
import { Card, DashTitle, EmptyBlock } from "../ui";
import { useStaff } from "../StaffAccess";
import { RESOURCES } from "./defs";
import type { ActionDef, ResourceDef } from "./def";
import { ActionDialog, ErrorBlock, Skeleton, StatusChip, errorText, fmtDateTime } from "./kit";

/** One record: its fields, status, history and the actions this role may take, each with a confirm step and a reason where needed. */
export function ResourceDetail<K extends ResourceKey>({ resource, reference }: { resource: K; reference: string }) {
  const def = RESOURCES[resource] as unknown as ResourceDef<ResourceRecords[K]>;
  const D = useAdminDetail(resource, reference);
  const { can } = useStaff();
  const toast = useToast();
  const [open, setOpen] = useState<ActionDef<ResourceRecords[K]> | null>(null);
  const back = dashHref("admin", def.slug);
  const Back = <Link href={back} className="mb-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand"><Icon name="arrow-left" size={16} />Back to {def.label.toLowerCase()}</Link>;
  const title = <span className="break-all">{reference}</span>;
  if (D.state === "loading") return <>{Back}<DashTitle>{title}</DashTitle><Card><Skeleton rows={6} /></Card></>;
  if (D.state === "error") return <>{Back}<DashTitle>{title}</DashTitle><Card>{D.error?.notFound ? <EmptyBlock icon="search" title="No record found" text="Check the reference and try again." /> : <ErrorBlock text={errorText(D.error)} onRetry={D.reload} />}</Card></>;
  if (D.state === "unconnected" || !D.data) return <>{Back}<DashTitle>{title}</DashTitle><Card><EmptyBlock icon="search" title="This record is not available" /></Card></>;
  const { record, timeline, allowedActions } = D.data;
  const acts = (def.actions ?? []).filter((a) => can(a.permission) && allowedActions.includes(a.key) && (a.when ? a.when(record) : true));
  const status = (record as { status?: string }).status;
  const fields = def.detail?.(record) ?? [];
  return (
    <>
      {Back}
      <DashTitle sub={def.label} actions={status ? <StatusChip value={status} /> : undefined}>{title}</DashTitle>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-5">
          <Card title="Details">
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              {[...fields, ["Created", fmtDateTime(record.createdAt)] as const].map(([l, v]) => <div key={l} className="min-w-0"><dt className="text-xs font-extrabold uppercase tracking-wide text-muted">{l}</dt><dd className="mt-0.5 break-words font-semibold">{v}</dd></div>)}
            </dl>
          </Card>
          <Card title="History">
            {timeline.length === 0 ? <p className="py-3 text-sm text-muted">No history yet.</p> : (
              <ol className="space-y-3">{timeline.map((t, i) => <li key={i} className="border-l-2 border-line pl-3 text-sm"><b>{t.event}</b>{t.note && <span className="block text-muted">{t.note}</span>}<span className="block text-xs text-muted">{fmtDateTime(t.at)}{t.actorName ? ` · ${t.actorName}` : ""}</span></li>)}</ol>
            )}
          </Card>
        </div>
        <Card title="Actions">
          {acts.length === 0 ? <p className="py-2 text-sm text-muted">No actions are available for this record in its current state.</p> : (
            <div className="flex flex-col gap-2">{acts.map((a) => <button key={a.key} type="button" className={`btn w-full ${a.tone === "outline" ? "bl" : a.tone === "danger" ? "bb" : "bs"}`} onClick={() => setOpen(a)}>{a.label}</button>)}</div>
          )}
        </Card>
      </div>
      {open && (
        <ActionDialog title={open.title} text={open.text} confirmLabel={open.confirmLabel ?? open.label} tone={open.tone === "danger" ? "danger" : "spark"} reason={open.reason} fields={open.fields}
          onClose={() => setOpen(null)}
          onSubmit={(body) => adminService(resource).act(reference, open.key, body)}
          onDone={(r) => { setOpen(null); toast.success(r.outcome === "awaiting_approval" ? "Recorded. It needs a second approval before it takes effect." : r.message ?? "Done."); D.reload(); }} />
      )}
    </>
  );
}
