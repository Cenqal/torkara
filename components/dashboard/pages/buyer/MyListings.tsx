"use client";
import Link from "next/link";
import { dashHref } from "../../nav";
import { Card, DashTitle, Stat, StatGrid } from "../../ui";
import { AccountDetail, AccountList, tile, useAccountSummary } from "../../account/Account";
import { ProductForm } from "../../shared/ProductForm";
import { useRouter } from "next/navigation";

const SUB = "Spare parts you sell as an individual";

function Tabs({ active }: { active: "listings" | "offers" | "sales" }) {
  const t: [string, string, string][] = [["listings", "My listings", "my-listings"], ["offers", "Offers received", "my-listings/offers"], ["sales", "Sales history", "my-listings/sales"]];
  return (
    <div className="hrow mb-5 flex gap-2">
      {t.map(([k, l, h]) => (
        <Link key={k} href={dashHref("buyer", h)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold ${active === k ? "bg-brand text-white" : "border border-line bg-panel"}`}>{l}</Link>
      ))}
    </div>
  );
}
function Meter() {
  const s = useAccountSummary().data?.listingSlots;
  return (
    <div className="pn mb-5 flex flex-wrap items-center gap-x-5 gap-y-3">
      <div className="min-w-0 flex-1"><b className="font-display">Listing slots</b><p className="text-sm text-muted">{s ? `${s.used} of ${s.max} in use.` : "—"} Pending, approved and live listings use a slot. Sold and rejected listings free it.</p></div>
      {s && <div className="flex gap-1.5" role="img" aria-label={`${s.used} of ${s.max} listing slots in use`}>{Array.from({ length: s.max }, (_, i) => <span key={i} className={`h-2.5 w-10 rounded-full ${i < s.used ? "bg-brand" : "bg-tint"}`} />)}</div>}
    </div>
  );
}

export function MyListings({ rest }: { rest: string[] }) {
  const sec = rest[0];
  const sum = useAccountSummary().data;
  const router = useRouter();
  if (sec === "offers") {
    return (
      <>
        <DashTitle sub={SUB}>Offers received</DashTitle>
        <Tabs active="offers" />
        <div className="mb-6"><StatGrid><Stat label="New offers" value={tile(sum, "offersNew")} /><Stat label="Countered" value={tile(sum, "offersCountered")} /><Stat label="Accepted" value={tile(sum, "offersAcceptedReceived")} /><Stat label="All offers" value={tile(sum, "offersAllReceived")} /></StatGrid></div>
        <AccountList role="buyer" resource="offers" fixedFilters={{ side: "received" }} />
      </>
    );
  }
  if (sec === "sales") {
    return (
      <>
        <DashTitle sub={SUB}>Sales history</DashTitle>
        <Tabs active="sales" />
        <p className="mb-4 text-sm text-muted">Sale proceeds are paid to your personal wallet after the buyer confirms fitment, minus the Tòrkárà commission.</p>
        <AccountList role="buyer" resource="orders" variant="selling" fixedFilters={{ side: "selling" }} />
      </>
    );
  }
  if (sec === "new") {
    return (
      <>
        <DashTitle sub={SUB} actions={<Link className="btn bl sm" href={dashHref("buyer", "my-listings")}>Back to my listings</Link>}>List a part</DashTitle>
        <Meter />
        <div className="grid items-start gap-5 lg:grid-cols-[2fr_1fr]">
          <Card title="Part details"><ProductForm role="buyer" onSaved={() => router.push(dashHref("buyer", "my-listings"))} /></Card>
          <Card title="How it works">
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted">
              <li>Tòrkárà reviews every listing before buyers can see it.</li>
              <li>Listings are always make-offer. Buyers send you their price.</li>
              <li>Sold and rejected listings free up a slot.</li>
              <li>Mark it Sold when it is gone. It then stops taking offers and orders.</li>
            </ul>
          </Card>
        </div>
      </>
    );
  }
  if (sec && !["offers", "sales", "new"].includes(sec)) return <AccountDetail role="buyer" resource="products" reference={decodeURIComponent(sec)} />;
  return (
    <>
      <DashTitle sub={SUB} actions={<Link className="btn bs sm" href={dashHref("buyer", "my-listings/new")}>List a part</Link>}>My listings</DashTitle>
      <Tabs active="listings" />
      <Meter />
      <div className="mb-6"><StatGrid><Stat label="Pending Review" value={tile(sum, "listingsPending")} /><Stat label="Approved" value={tile(sum, "listingsApproved")} /><Stat label="Active" value={tile(sum, "listingsLive")} /><Stat label="Sold" value={tile(sum, "listingsSold")} /></StatGrid></div>
      <AccountList role="buyer" resource="products" />
    </>
  );
}
