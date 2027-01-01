"use client";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { TodayDate, WelcomeHeading } from "../WelcomeHeading";
import { WalletCard } from "../WalletCard";
import { Card, DashTitle, EmptyBlock, PendingButton } from "../ui";
import { dashHref, ROLE_LABEL, type DashRole } from "../nav";
import { useAccountSummary } from "../account/Account";
import { money } from "../admin/kit";
import type { AccountSummary } from "@/lib/account/types";

const STATUS = ["Awaiting shipment", "Shipped", "Delivered", "Return requested", "Completed", "Refunded to wallet"];
const n = (v?: number) => (v === undefined ? "—" : String(v));
const STATUS_KEYS = ["awaiting_shipment", "with_courier", "delivered", "return_requested", "completed", "refunded"] as const;

function profileSteps(role: DashRole): [string, string, string, keyof AccountSummary["profile"]][] {
  const seller = role !== "buyer";
  return [
    ["Your name", "Add your full name to your account", dashHref(role, "settings/account"), "name"],
    ["Delivery address", "Used to fill in checkout for you", dashHref(role, "settings/addresses"), "deliveryAddress"],
    ...(seller ? ([["Pickup address", "Where GIG Logistics collects your orders", dashHref(role, "settings/addresses"), "pickupAddress"]] as [string, string, string, keyof AccountSummary["profile"]][]) : []),
    ["Phone number", "So couriers can reach you for delivery", dashHref(role, "settings/account"), "phone"],
    ...(seller ? [] : ([["Verify your identity", "Confirm your NIN to keep Tòrkárà safe", dashHref(role, "settings/nin"), "identity"]] as [string, string, string, keyof AccountSummary["profile"]][])),
    ["Wallet PIN", "Create a 4-digit PIN and add a withdrawal account", dashHref(role, "wallet/setup"), "walletPin"],
  ];
}

function Kpi({ label, value, icon, href }: { label: string; value: string; icon: string; href: string }) {
  return (
    <Link href={href} className="flex items-start gap-3 rounded-2xl border border-line bg-panel p-4 transition hover:border-brand hover:shadow-lg">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-tint text-brand"><Icon name={icon} size={22} /></span>
      <span className="min-w-0"><span className="block text-sm text-muted">{label}</span><b className="block truncate font-display text-2xl font-extrabold">{value}</b></span>
    </Link>
  );
}

/** Overview page shared by buyer, merchant and distributor dashboards. All figures are zero until data is connected. */
export function OverviewPage({ role }: { role: DashRole }) {
  const buyer = role === "buyer";
  const sum = useAccountSummary().data;
  const c = sum?.counts;
  const all = profileSteps(role);
  // With no summary every step is shown as still to do; once the service answers, completed steps drop out.
  const steps = sum ? all.filter((x) => !sum.profile[x[3]]) : all;
  const [first, ...rest] = steps;
  const done = sum ? all.length - steps.length : 0;
  const kpis: [string, string, string, string][] = buyer
    ? [["Active orders", n(c?.activeOrders), "package", dashHref(role, "orders")], ["Open offers", n(c?.openOffers), "tag", dashHref(role, "offers")], ["Saved parts", n(c?.savedParts), "heart", dashHref(role, "saved")]]
    : [
        ["Sales this month", sum ? money(sum.salesThisMonth) : "—", "receipt", dashHref(role, "wallet")],
        [role === "merchant" ? "Orders to ship" : "Bulk orders to ship", n(c?.ordersToShip), "package", dashHref(role, "orders")],
        [role === "merchant" ? "Open offers" : "Quote requests", n(c?.openOffers), "tag", dashHref(role, "offers")],
        ["Rating", sum?.rating !== undefined ? sum.rating.toFixed(1) : "—", "star", dashHref(role, "reviews")],
      ];
  const attention: [string, string, string, number | undefined][] = buyer
    ? [["Delivered, confirm fitment", dashHref(role, "orders"), "package", c?.deliveredToConfirm], ["Open offers", dashHref(role, "offers"), "tag", c?.openOffers], ["Unread messages", dashHref(role, "messages"), "inbox", c?.unreadMessages]]
    : [
        [role === "merchant" ? "Orders to ship" : "Bulk orders to ship", dashHref(role, "orders"), "package", c?.ordersToShip],
        ["Return requests", dashHref(role, "orders"), "scale", c?.returnRequests],
        [role === "merchant" ? "Offers to answer" : "Quote requests", dashHref(role, "offers"), "tag", c?.offersToAnswer],
        ["Unread messages", dashHref(role, "messages"), "inbox", c?.unreadMessages],
      ];
  const quick: [string, string, string][] = buyer
    ? [["search", "Browse parts", "/search"], ["tag", "Negotiable parts", "/offers"], ["scale", "Compare sellers", "/compare"], ["package", "Bulk quotes", "/bulk"]]
    : [
        ["plus", role === "merchant" ? "Add a product" : "Add to catalogue", role === "merchant" ? dashHref(role, "inventory/new") : dashHref(role, "catalogue")],
        ["store", "Manage storefront", `${dashHref(role, "settings")}/storefront`],
        ["megaphone", "Spotlight", "/advertise"],
        ["wallet", "Withdraw", dashHref(role, "wallet")],
      ];
  return (
    <>
      <DashTitle
        sub={<><TodayDate /> · {ROLE_LABEL[role]}</>}
        actions={buyer ? <Link href="/search" className="btn bs sm">Browse parts</Link> : <><Link href={`${dashHref(role, "settings")}/storefront`} className="btn bl sm">Storefront</Link><PendingButton small>View my store</PendingButton></>}
      >
        <WelcomeHeading />
      </DashTitle>

      <section aria-label="Complete your profile" className="pn mb-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-3"><h2 className="font-display font-bold">Complete your profile</h2><span className="text-sm text-muted">{done} of {all.length}</span></div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-tint" role="progressbar" aria-valuemin={0} aria-valuemax={all.length} aria-valuenow={done}><div className="h-full rounded-full bg-brand" style={{ width: `${(done / all.length) * 100}%` }} /></div>
          </div>
          {first && <Link href={first[2]} className="btn bs sm">{first[0]}</Link>}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
          {rest.map(([t, , h]) => (
            <li key={t}><Link href={h} className="inline-flex items-center gap-2 py-1 text-sm font-bold text-brand hover:underline"><span className="h-1.5 w-1.5 rounded-full bg-current" />{t}</Link></li>
          ))}
        </ul>
      </section>

      <div className={`mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 ${kpis.length === 3 ? "xl:grid-cols-3" : "xl:grid-cols-4"}`}>
        {kpis.map(([l, v, ic, h]) => <Kpi key={l} label={l} value={v} icon={ic} href={h} />)}
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-5">
          <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
            <Card title={buyer ? "Spending" : "Sales"}>
              <p className="text-sm text-muted">Last 6 months</p>
              <div className="mt-4 flex items-end gap-2 sm:gap-3" role="img" aria-label={sum ? "Monthly totals" : "No data yet"}>
                {(sum?.monthly ?? Array.from({ length: 6 }, () => null)).map((m, i, arr) => {
                  const max = Math.max(1, ...arr.map((x) => x?.amount ?? 0));
                  return (
                    <div key={i} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                      <div className="flex h-36 w-full items-end"><div className="w-full rounded-t-xl bg-tint" style={{ height: `${m && m.amount ? Math.max(4, (m.amount / max) * 100) : 4}%`, background: m && m.amount ? "var(--brand, #275EED)" : undefined }} /></div>
                      <span className="text-xs text-muted">{m ? m.month : "—"}</span>
                    </div>
                  );
                })}
              </div>
            </Card>
            <Card title="Orders by status">
              <p className="mb-3 text-sm text-muted">{sum ? `${STATUS_KEYS.reduce((a, k) => a + (sum.ordersByStatus[k] ?? 0), 0)} orders in total` : "No orders yet"}</p>
              {STATUS.map((label, i) => {
                const k = STATUS_KEYS[i]!; const v = sum?.ordersByStatus[k];
                const total = sum ? STATUS_KEYS.reduce((a, x) => a + (sum.ordersByStatus[x] ?? 0), 0) : 0;
                return (
                  <div key={label} className="mb-2.5">
                    <div className="flex justify-between text-sm"><span>{label}</span><b>{n(v)}</b></div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-tint"><div className="h-full rounded-full bg-brand" style={{ width: `${total && v ? (v / total) * 100 : 0}%` }} /></div>
                  </div>
                );
              })}
            </Card>
          </div>
          <div className="pn !p-2">
            <div className="flex items-center justify-between px-3 pb-1 pt-3"><h2 className="font-display font-bold">Recent orders</h2><Link href={dashHref(role, "orders")} className="text-sm font-extrabold text-brand">View all</Link></div>
            {sum && sum.recentOrders.length > 0 ? (
              <ul className="divide-y divide-line">{sum.recentOrders.map((o) => <li key={o.reference}><Link href={dashHref(role, `orders/${encodeURIComponent(o.reference)}`)} className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm hover:bg-tint"><span className="min-w-0"><b className="block truncate">{o.itemSummary}</b><span className="text-xs text-muted">{o.reference}</span></span><span className="shrink-0 font-bold">{money(o.amount)}</span></Link></li>)}</ul>
            ) : <p className="px-3 py-6 text-center text-sm text-muted">No orders yet.</p>}
          </div>
          <section aria-label="Recent notifications" className="pn !p-2">
            <div className="flex items-center justify-between px-3 pb-1 pt-3"><h2 className="font-display font-bold">Recent notifications</h2><Link href={dashHref(role, "notifications")} className="text-sm font-extrabold text-brand">View all</Link></div>
            <p className="px-3 py-6 text-center text-sm text-muted">You are all caught up.</p>
          </section>
        </div>
        <aside className="space-y-5" aria-label="Summary">
          <WalletCard role={role} size="sm" available={sum?.wallet.balance.amount} actions={
            <div className="grid grid-cols-2 gap-2.5">
              <Link href={dashHref(role, "wallet")} className="btn bs sm w-full justify-center">Deposit</Link>
              <Link href={dashHref(role, "wallet")} className="btn bl sm w-full justify-center">Withdraw</Link>
            </div>
          } />
          <Card title="Needs your attention">
            {attention.map(([l, h, ic, v]) => (
              <Link key={l} href={h} className="flex items-center gap-3 border-t border-line py-2.5 text-sm first:border-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tint text-brand"><Icon name={ic} size={18} /></span>
                <span className="min-w-0 flex-1">{l}</span><b>{n(v)}</b>
              </Link>
            ))}
          </Card>
          <Card title="Quick actions">
            <div className="grid grid-cols-2 gap-2.5">
              {quick.map(([ic, t, h]) => (
                <Link key={t} href={h} className="flex flex-col gap-2 rounded-2xl bg-tint p-3.5 text-sm font-bold transition hover:bg-[#DCE5FD]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-brand"><Icon name={ic} size={18} /></span>{t}
                </Link>
              ))}
            </div>
          </Card>
        </aside>
      </div>
    </>
  );
}
export { EmptyBlock };
