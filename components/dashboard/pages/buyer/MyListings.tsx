"use client";
import Link from "next/link";
import { SYSTEMS } from "@/lib/content/categories";
import { NG_STATES } from "@/lib/content/ng-states";
import { dashHref } from "../../nav";
import { Card, DashTitle, DataTable, Field, PendingButton, SelectField, AreaField, Stat, StatGrid } from "../../ui";
import { FilterTabs } from "../../shared/FilterTabs";
import { ImageGrid, ShipmentMeasurements } from "../../shared/forms";

const SUB = "Spare parts you sell as an individual";
const MAX = 4;
const LBL = { pending: "Pending Review", approved: "Approved", active: "Active", sold: "Sold", rejected: "Rejected" } as const;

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
  return (
    <div className="pn mb-5 flex flex-wrap items-center gap-x-5 gap-y-3">
      <div className="min-w-0 flex-1"><b className="font-display">Listing slots</b><p className="text-sm text-muted">0 of {MAX} in use. Pending, approved and live listings use a slot. Sold and rejected listings free it.</p></div>
      <div className="flex gap-1.5" role="img" aria-label={`0 of ${MAX} listing slots in use`}>{Array.from({ length: MAX }, (_, i) => <span key={i} className="h-2.5 w-10 rounded-full bg-tint" />)}</div>
    </div>
  );
}

export function MyListings({ rest }: { rest: string[] }) {
  const sec = rest[0];
  if (sec === "offers") {
    return (
      <>
        <DashTitle sub={SUB}>Offers received</DashTitle>
        <Tabs active="offers" />
        <div className="mb-6"><StatGrid><Stat label="New offers" value="0" /><Stat label="Countered" value="0" /><Stat label="Accepted" value="0" /><Stat label="All offers" value="0" /></StatGrid></div>
        <FilterTabs label="Filter offers" tabs={[["all", "All"], ["new", "New"], ["countered", "Countered"], ["accepted", "Accepted"], ["closed", "Closed"]]}>
          {() => <Card><DataTable columns={["Part", "From", "Asking", "Offer", "Status", "Action"]} min={640} empty={{ icon: "tag", title: "No offers here", text: "Buyers send offers on your listings. They appear here for you to accept, counter or decline." }} /></Card>}
        </FilterTabs>
      </>
    );
  }
  if (sec === "sales") {
    return (
      <>
        <DashTitle sub={SUB}>Sales history</DashTitle>
        <Tabs active="sales" />
        <div className="mb-6"><StatGrid><Stat label="Sales" value="0" /><Stat label="Completed" value="0" /><Stat label="In Shield" value="₦0" /><Stat label="Paid to wallet" value="₦0" /></StatGrid></div>
        <p className="mb-4 text-sm text-muted">Sale proceeds are paid to your personal wallet after the buyer confirms fitment, minus the Tòrkárà commission.</p>
        <Card><DataTable columns={["Order", "Part", "Buyer", "Sale price", "You receive", "Status", ""]} min={760} empty={{ icon: "package", title: "No sales yet", text: "When a buyer orders one of your parts, the sale appears here." }} /></Card>
      </>
    );
  }
  if (sec === "new") {
    return (
      <>
        <DashTitle sub={SUB} actions={<Link className="btn bl sm" href={dashHref("buyer", "my-listings")}>Back to my listings</Link>}>List a part</DashTitle>
        <Meter />
        <div className="grid items-start gap-5 lg:grid-cols-2">
          <Card title="Part details">
            <Field label="Part name" placeholder="e.g. Toyota Corolla front bumper" />
            <SelectField label="System category" options={["Choose a category", ...SYSTEMS]} />
            <SelectField label="Condition" options={["Tokunbo (Used)", "New"]} />
            <Field label="Fits (make, model, years)" placeholder="e.g. Toyota Corolla 2014–2019" />
            <AreaField label="Description" rows={3} placeholder="Condition, part number, reason for selling" />
            <Field label="Asking price (NGN)" type="number" placeholder="0" />
            <SelectField label="State where the part is" options={["Choose a state", ...NG_STATES]} />
            <Field label="City" placeholder="City" />
            <ShipmentMeasurements />
            <ImageGrid />
            <PendingButton className="mt-5">Submit for review</PendingButton>
          </Card>
          <Card title="How it works">
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted">
              <li>Tòrkárà reviews every listing before buyers can see it.</li>
              <li>Listings are always make-offer. Buyers send you their price.</li>
              <li>You can have up to {MAX} listings at a time. Sold and rejected listings free up a slot.</li>
              <li>Mark it Sold when it is gone. It then stops taking offers and orders.</li>
            </ul>
          </Card>
        </div>
      </>
    );
  }
  return (
    <>
      <DashTitle sub={SUB} actions={<Link className="btn bs sm" href={dashHref("buyer", "my-listings/new")}>List a part</Link>}>My listings</DashTitle>
      <Tabs active="listings" />
      <Meter />
      <div className="mb-6"><StatGrid><Stat label="Pending Review" value="0" /><Stat label="Approved" value="0" /><Stat label="Active" value="0" /><Stat label="Sold" value="0" /></StatGrid></div>
      <FilterTabs label="Filter listings" tabs={[["all", "All"], ...Object.entries(LBL).map(([k, l]) => [k, l] as const)]}>
        {() => (
          <Card>
            <DataTable columns={["Part", "Asking price", "Offers", "Status", ""]} min={560} empty={{ icon: "package", title: "No listings here", text: "List a spare part you own. Our team reviews it before it goes live.", cta: <Link className="btn bs" href={dashHref("buyer", "my-listings/new")}>List a part</Link> }} />
          </Card>
        )}
      </FilterTabs>
    </>
  );
}

