import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { formatMoney } from "@/lib/format";
import { TodayDate, WelcomeHeading } from "../WelcomeHeading";
import { Card, DashTitle, EmptyBlock, PendingButton } from "../ui";
import { dashHref, ROLE_LABEL, type DashRole } from "../nav";

const STATUS = ["Awaiting shipment", "Shipped", "Delivered", "Return requested", "Completed", "Refunded to wallet"];
const MONTHS = ["", "", "", "", "", ""];

function profileSteps(role: DashRole): [string, string, string][] {
  const seller = role !== "buyer";
  return [
    ["Your name", "Add your full name to your account", dashHref(role, "settings/account")],
    ["Delivery address", "Used to fill in checkout for you", dashHref(role, "settings/addresses")],
    ...(seller ? ([["Pickup address", "Where GIG Logistics collects your orders", dashHref(role, "settings/addresses")]] as [string, string, string][]) : []),
    ["Phone number", "So couriers can reach you for delivery", dashHref(role, "settings/account")],
    ...(seller ? [] : ([["Verify your identity", "Confirm your NIN to keep Tòrkárà safe", dashHref(role, "settings/nin")]] as [string, string, string][])),
    ["Wallet PIN", "Create a 4-digit PIN and add a withdrawal account", dashHref(role, "wallet/setup")],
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
  const steps = profileSteps(role);
  const [first, ...rest] = steps;
  const kpis: [string, string, string, string][] = buyer
    ? [["Active orders", "0", "package", dashHref(role, "orders")], ["Open offers", "0", "tag", dashHref(role, "offers")], ["Saved parts", "0", "heart", dashHref(role, "saved")]]
    : [
        ["Sales this month", formatMoney(0), "receipt", dashHref(role, "wallet")],
        [role === "merchant" ? "Orders to ship" : "Bulk orders to ship", "0", "package", dashHref(role, "orders")],
        [role === "merchant" ? "Open offers" : "Quote requests", "0", "tag", dashHref(role, "offers")],
        ["Rating", "—", "star", dashHref(role, "reviews")],
      ];
  const attention: [string, string, string][] = buyer
    ? [["Delivered, confirm fitment", dashHref(role, "orders"), "package"], ["Open offers", dashHref(role, "offers"), "tag"], ["Unread messages", dashHref(role, "messages"), "inbox"]]
    : [
        [role === "merchant" ? "Orders to ship" : "Bulk orders to ship", dashHref(role, "orders"), "package"],
        ["Return requests", dashHref(role, "orders"), "scale"],
        [role === "merchant" ? "Offers to answer" : "Quote requests", dashHref(role, "offers"), "tag"],
        ["Unread messages", dashHref(role, "messages"), "inbox"],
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
            <div className="flex items-baseline justify-between gap-3"><h2 className="font-display font-bold">Complete your profile</h2><span className="text-sm text-muted">0 of {steps.length}</span></div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-tint" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={0}><div className="h-full rounded-full bg-brand" style={{ width: "0%" }} /></div>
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
              <div className="mt-4 flex items-end gap-2 sm:gap-3" role="img" aria-label="No data yet">
                {MONTHS.map((_, i) => (
                  <div key={i} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                    <div className="flex h-36 w-full items-end"><div className="w-full rounded-t-xl bg-tint" style={{ height: "4%" }} /></div>
                    <span className="text-xs text-muted">—</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card title="Orders by status">
              <p className="mb-3 text-sm text-muted">0 orders in total</p>
              {STATUS.map((s) => (
                <div key={s} className="mb-2.5">
                  <div className="flex justify-between text-sm"><span>{s.split(" · ")[0]}</span><b>0</b></div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-tint"><div className="h-full rounded-full bg-brand" style={{ width: "0%" }} /></div>
                </div>
              ))}
            </Card>
          </div>
          <div className="pn !p-2">
            <div className="flex items-center justify-between px-3 pb-1 pt-3"><h2 className="font-display font-bold">Recent orders</h2><Link href={dashHref(role, "orders")} className="text-sm font-extrabold text-brand">View all</Link></div>
            <p className="px-3 py-6 text-center text-sm text-muted">No orders yet.</p>
          </div>
          <section aria-label="Recent notifications" className="pn !p-2">
            <div className="flex items-center justify-between px-3 pb-1 pt-3"><h2 className="font-display font-bold">Recent notifications</h2><Link href={dashHref(role, "notifications")} className="text-sm font-extrabold text-brand">View all</Link></div>
            <p className="px-3 py-6 text-center text-sm text-muted">You are all caught up.</p>
          </section>
        </div>
        <aside className="space-y-5" aria-label="Summary">
          <div className={`flex flex-col justify-between gap-5 rounded-[28px] p-5 text-white sm:p-6 ${role === "distributor" ? "bg-navy" : "bg-brand"}`}>
            <div className="min-w-0">
              <p className="text-sm" style={{ opacity: 0.9 }}>Tòrkárà Wallet</p>
              <p className="mt-1 break-words font-display text-[2rem] font-extrabold leading-tight sm:text-4xl">{formatMoney(0)}</p>
              <p className="mt-1 text-sm font-bold" style={{ opacity: 0.95 }}>{buyer ? "Available" : `Available · + ${formatMoney(0)} pending`}</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <Link href={dashHref(role, "wallet")} className="btn bs sm w-full justify-center">Deposit</Link>
              <Link href={dashHref(role, "wallet")} className="btn bl sm w-full justify-center">Withdraw</Link>
            </div>
          </div>
          <Card title="Needs your attention">
            {attention.map(([l, h, ic]) => (
              <Link key={l} href={h} className="flex items-center gap-3 border-t border-line py-2.5 text-sm first:border-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tint text-brand"><Icon name={ic} size={18} /></span>
                <span className="min-w-0 flex-1">{l}</span><b>0</b>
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
