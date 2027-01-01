"use client";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { dashHref } from "../../nav";
import { Card, DashTitle } from "../../ui";
import { useStaff } from "../../StaffAccess";
import { fmtCount, useAdminSummary } from "../../admin/SummaryContext";
import { fmtDateTime, humanize, money } from "../../admin/kit";
import type { AdminSummary } from "@/lib/admin/types";

const KPIS: readonly [label: string, pick: (s: AdminSummary) => string, icon: string, slug: string][] = [
  ["Buyers", (s) => fmtCount(s.counts.buyers), "users", "users"], ["Merchants", (s) => fmtCount(s.counts.merchants), "users", "sellers"], ["Distributors", (s) => fmtCount(s.counts.distributors), "truck", "sellers"], ["Live listings", (s) => fmtCount(s.counts.liveListings), "layers", "listings"],
  ["Open orders", (s) => fmtCount(s.counts.openOrders), "package", "orders"], ["Protected by Shield", (s) => money(s.shield.protectedAmount), "shield", "transactions"], ["Released to sellers", (s) => money(s.shield.releasedAmount), "wallet", "transactions"], ["Suspended stores", (s) => fmtCount(s.counts.suspendedStores), "flag", "sellers"],
];
/** [label, section slug, icon]. The number comes from summary.queues[slug]. */
const QUEUE: readonly [string, string, string][] = [
  ["Seller verifications to review", "sellers", "shield"], ["Individual listings awaiting approval", "listings", "layers"], ["Open disputes", "disputes", "scale"], ["Ads awaiting review", "advertising", "megaphone"], ["Reports to handle", "reports", "flag"],
];
const STATUS = ["awaiting_shipment", "shipped", "delivered", "return_requested", "completed", "refunded", "cancelled"] as const;

export function AdminOverview() {
  const { canSee } = useStaff();
  const sum = useAdminSummary().data;
  const kpis = KPIS.filter((k) => canSee(k[3]));
  const queue = QUEUE.filter((q) => canSee(q[1]));
  const total = sum ? STATUS.reduce((a, s) => a + (sum.ordersByStatus[s] ?? 0), 0) : 0;
  return (
    <>
      <DashTitle sub="Platform administration">Master Dashboard</DashTitle>
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map(([l, pick, ic, slug]) => (
          <Link key={l} href={dashHref("admin", slug)} className="pn !p-4 block hover:shadow-md">
            <div className="flex items-center justify-between gap-2"><span className="text-sm text-muted">{l}</span><span className="text-brand"><Icon name={ic} size={18} /></span></div>
            <p className="mt-1 font-display text-2xl font-extrabold">{sum ? pick(sum) : "—"}</p>
          </Link>
        ))}
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card title="Needs your attention">
          {queue.map(([t, slug, ic]) => (
            <Link key={t} href={dashHref("admin", slug)} className="flex items-center gap-3 border-t border-line py-3 first:border-0">
              <Icon name={ic} size={18} /><span className="flex-1 text-sm font-bold">{t}</span><span className="rounded-full bg-tint px-2.5 py-0.5 text-xs font-extrabold text-muted">{fmtCount(sum?.queues[slug])}</span>
            </Link>
          ))}
        </Card>
        <Card title="Orders by status">
          {STATUS.map((s) => {
            const n = sum?.ordersByStatus[s];
            return (
              <div key={s} className="mb-2"><div className="flex justify-between text-xs"><span>{humanize(s)}</span><b>{fmtCount(n)}</b></div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-tint"><div className="h-full bg-brand" style={{ width: `${total && n ? (n / total) * 100 : 0}%` }} /></div></div>
            );
          })}
        </Card>
      </div>
      <div className="mt-5">
        <Card title="Recent activity">
          {sum && sum.recentActivity.length > 0 ? (
            <ul className="divide-y divide-line text-sm">{sum.recentActivity.map((a, i) => <li key={i} className="flex flex-wrap items-center justify-between gap-2 py-2">{a.href ? <Link className="font-bold text-brand" href={a.href}>{a.text}</Link> : <span>{a.text}</span>}<span className="text-xs text-muted">{fmtDateTime(a.at)}</span></li>)}</ul>
          ) : <p className="py-4 text-sm text-muted">No activity yet.</p>}
        </Card>
      </div>
    </>
  );
}
