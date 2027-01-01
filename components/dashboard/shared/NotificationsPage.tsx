"use client";
import { useState } from "react";
import Link from "next/link";
import { DashTitle } from "../ui";
import { Icon } from "@/components/ui/Icon";
import { useAccountList } from "@/lib/account/hooks";
import { accountService } from "@/lib/account/services";
import { ErrorBlock, Skeleton, errorText, fmtDateTime } from "../admin/kit";
import { dashHref, type DashRole } from "../nav";

const FILTERS = [["all", "All"], ["unread", "Unread"], ["orders", "Orders"], ["updates", "Updates"]] as const;
type F = (typeof FILTERS)[number][0];

/** Notifications with All / Unread / Orders / Updates filters, from GET /me/notifications. Opening one marks it read on the server. */
export function NotificationsPage({ role }: { role: DashRole }) {
  const [f, setF] = useState<F>("all");
  const [open, setOpen] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const data = useAccountList("notifications", { tab: f === "all" ? undefined : f, page, pageSize: 20 });
  const items = data.data?.items ?? [];
  const counts = data.data?.counts ?? {};
  const toggle = (ref: string, read: boolean) => {
    const o = open === ref; setOpen(o ? null : ref);
    if (!o && !read) accountService("notifications").act(ref, "mark-read", {}).then(data.reload, () => {});
  };
  return (
    <div data-role={role}>
      <DashTitle sub="Offers, orders, messages and wallet activity in one place.">Notifications</DashTitle>
      <div className="hrow mb-4 flex max-w-3xl gap-2" role="group" aria-label="Filter notifications">
        {FILTERS.map(([k, l]) => (
          <button key={k} type="button" aria-pressed={f === k} onClick={() => { setF(k); setPage(1); }} className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold ${f === k ? "bg-brand text-white" : "border border-line bg-panel"}`}>
            {l}{counts[k] !== undefined && <span className={f === k ? "text-white/80" : "text-muted"}>{counts[k]}</span>}
          </button>
        ))}
      </div>
      <div className="pn max-w-3xl !p-2">
        {data.state === "loading" ? <div className="p-4"><Skeleton rows={4} /></div>
          : data.state === "error" ? <div className="p-4"><ErrorBlock text={errorText(data.error)} onRetry={data.reload} /></div>
          : items.length === 0 ? <p className="p-6 text-center text-sm text-muted">{data.state === "unconnected" ? "Notifications are not available yet." : f === "unread" ? "You are all caught up." : "Nothing here yet."}</p>
          : (
            <ul className="divide-y divide-line">
              {items.map((n) => {
                const isOpen = open === n.reference;
                return (
                  <li key={n.reference}>
                    <button type="button" aria-expanded={isOpen} onClick={() => toggle(n.reference, n.read)} className="flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left transition hover:bg-tint">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-brand"><Icon name={n.kind === "wallet" ? "wallet" : n.kind === "order" ? "package" : "bell"} size={18} /></span>
                      <span className="min-w-0 flex-1"><b className="block text-sm">{n.title}</b><span className="block text-xs text-muted">{fmtDateTime(n.createdAt)}</span></span>
                      {!n.read && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-spark" aria-label="Unread" />}
                      <span className="text-muted"><Icon name="chevron-down" size={18} className={isOpen ? "rotate-180" : ""} /></span>
                    </button>
                    {isOpen && (
                      <div className="space-y-2 px-2 pb-4 pt-2">
                        {n.text && <p className="rounded-xl bg-tint p-3 text-sm">{n.text}</p>}
                        {n.targetReference && n.kind === "order" && <Link className="btn bl sm" href={dashHref(role, `orders/${encodeURIComponent(n.targetReference)}`)}>View order</Link>}
                        {n.targetReference && n.kind === "wallet" && <Link className="btn bl sm" href={dashHref(role, "wallet")}>Open wallet</Link>}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        {data.data && data.data.total > 20 && (
          <div className="flex justify-between p-3"><button className="btn bl sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</button><button className="btn bl sm" disabled={page * 20 >= data.data.total} onClick={() => setPage((p) => p + 1)}>Next</button></div>
        )}
      </div>
    </div>
  );
}
