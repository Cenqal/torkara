"use client";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { formatMoney } from "@/lib/format";
import { dashHref } from "../../nav";
import { Card, DashTitle } from "../../ui";
import { useStaff } from "../../StaffAccess";

const KPIS: readonly [label: string, value: string, icon: string, slug: string][] = [
  ["Buyers", "0", "users", "users"], ["Merchants", "0", "users", "sellers"], ["Distributors", "0", "truck", "sellers"], ["Live listings", "0", "layers", "listings"],
  ["Open orders", "0", "package", "orders"], ["Protected by Shield", formatMoney(0), "shield", "transactions"], ["Released to sellers", formatMoney(0), "wallet", "transactions"], ["Suspended stores", "0", "flag", "sellers"],
];
const QUEUE: readonly [string, string, string][] = [
  ["Seller verifications to review", "sellers", "shield"], ["Individual listings awaiting approval", "listings", "layers"], ["Open disputes", "disputes", "scale"], ["Ads awaiting review", "advertising", "megaphone"], ["Reported listings", "reports", "flag"],
];
const STATUS = ["Awaiting shipment", "Shipped", "Delivered", "Return requested", "Completed", "Refunded", "Cancelled"];

export function AdminOverview() {
  const { canSee } = useStaff();
  const kpis = KPIS.filter((k) => canSee(k[3]));
  const queue = QUEUE.filter((q) => canSee(q[1]));
  return (
    <>
      <DashTitle sub="Platform administration">Master Dashboard</DashTitle>
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map(([l, v, ic, slug]) => (
          <Link key={l} href={dashHref("admin", slug)} className="pn !p-4 block hover:shadow-md">
            <div className="flex items-center justify-between gap-2"><span className="text-sm text-muted">{l}</span><span className="text-brand"><Icon name={ic} size={18} /></span></div>
            <p className="mt-1 font-display text-2xl font-extrabold">{v}</p>
          </Link>
        ))}
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card title="Needs your attention">
          {queue.map(([t, slug, ic]) => (
            <Link key={t} href={dashHref("admin", slug)} className="flex items-center gap-3 border-t border-line py-3 first:border-0">
              <Icon name={ic} size={18} /><span className="flex-1 text-sm font-bold">{t}</span><span className="rounded-full bg-tint px-2.5 py-0.5 text-xs font-extrabold text-muted">0</span>
            </Link>
          ))}
        </Card>
        <Card title="Orders by status">
          {STATUS.map((s) => (
            <div key={s} className="mb-2"><div className="flex justify-between text-xs"><span>{s}</span><b>0</b></div><div className="mt-1 h-2 overflow-hidden rounded-full bg-tint"><div className="h-full bg-brand" style={{ width: "0%" }} /></div></div>
          ))}
        </Card>
      </div>
      <div className="mt-5">
        <Card title="Recent activity"><p className="py-4 text-sm text-muted">No activity yet.</p></Card>
      </div>
    </>
  );
}
