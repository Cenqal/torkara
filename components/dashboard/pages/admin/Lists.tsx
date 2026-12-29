"use client";
import { useState } from "react";
import { formatMoney } from "@/lib/format";
import { COUNTRIES } from "@/lib/content/countries";
import { VEHICLE_TYPES, SYSTEMS } from "@/lib/content/categories";
import { COMMISSION_RATE, SERVICE_VAT_RATE } from "@/lib/content/policy";
import { Card, DashTitle, DataTable, EmptyBlock, Field, PendingButton, SelectField, AreaField, Stat, StatGrid, SubTabs, ChartFrame } from "../../ui";
import { FilterTabs } from "../../shared/FilterTabs";
import { dashHref } from "../../nav";
import { AdminList, SearchBox } from "./common";

const A = (s: string) => dashHref("admin", s);

export const AdminUsers = () => (
  <>
    <DashTitle sub="Every account on the platform">Users</DashTitle>
    <AdminList search="Search by name, email or phone" tabs={["All", "Buyers", "Sellers", "Staff"]} columns={["Account", "Name", "Type", "Status", ""]} empty={{ icon: "users", title: "No accounts yet", text: "Accounts appear here once people sign up." }} />
    <div className="mt-5"><Card title="Account closure requests"><p className="text-sm text-muted">No open requests.</p></Card></div>
  </>
);

export const AdminSellers = () => (
  <>
    <DashTitle sub="Review applications, documents and store status">Merchants and distributors</DashTitle>
    <AdminList search="Search stores" tabs={["All", "Pending verification", "Suspended"]} empty={{ title: "No stores match.", text: "Applications and stores appear here." }} />
  </>
);

export function AdminListings() {
  return (
    <>
      <DashTitle sub="Review, remove and restore products">Listings</DashTitle>
      <Card className="mb-4">
        <Field label="Reason (required to reject or remove; sent to the seller)" placeholder="e.g. Photos do not show the part clearly" />
      </Card>
      <SearchBox placeholder="Search listings" />
      <FilterTabs label="Status" tabs={[["All", "All"], ["Pending review", "Pending review"], ["Live", "Live"], ["Removed", "Removed"]]}>
        {() => (
          <>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-muted">Seller type</p>
            <FilterTabs label="Seller type" tabs={["All sellers", "Individual", "Merchant", "Distributor"].map((t) => [t, t] as const)}>
              {() => <Card><EmptyBlock icon="layers" title="No listings yet" text="Listings appear here for review once sellers publish them." /></Card>}
            </FilterTabs>
          </>
        )}
      </FilterTabs>
    </>
  );
}

export function AdminOrders() {
  return (
    <>
      <DashTitle sub="Every order on the platform">Orders</DashTitle>
      <AdminList search="Search orders" tabs={["All", "Open", "Returns", "Completed", "Cancelled"]} columns={["Order", "Item", "Buyer", "Seller", "Amount", "Status", "Intervene"]} min={640} empty={{ icon: "package", title: "No orders yet", text: "Orders appear here once buyers check out." }} />
    </>
  );
}

export function AdminDelivery() {
  return (
    <>
      <DashTitle sub="GIG Logistics shipments and product measurements">Delivery</DashTitle>
      <div className="mb-5"><StatGrid><Stat label="Shipments" value="0" /><Stat label="Awaiting pickup" value="0" /><Stat label="In transit" value="0" /><Stat label="Measurements to review" value="0" /></StatGrid></div>
      <Card title="Shipments"><DataTable columns={["Order", "Merchant", "Option", "Charge", "Waybill", "Status"]} min={720} empty={{ icon: "truck", title: "No shipments yet" }} /></Card>
      <div className="mt-5"><Card title="Product measurements to review"><EmptyBlock icon="layers" title="Nothing to review" text="Listings with missing or suspicious weight or size appear here." /></Card></div>
      <p className="mt-4 text-xs text-muted">Quotes, collection centres, bookings and tracking come from GIG Logistics through the backend once it is connected.</p>
    </>
  );
}

export function AdminDisputes() {
  return (
    <>
      <DashTitle sub="Review the evidence, then decide where the protected payment goes and who pays return delivery">Disputes and returns</DashTitle>
      <AdminList tabs={["Open", "Closed", "All"]} empty={{ title: "Nothing here.", text: "Buyer cases and return requests appear here." }} extra={null} />
      <div className="mt-6"><h2 className="mb-2 font-display text-xl font-extrabold">Buyer cases</h2><Card><EmptyBlock icon="scale" title="No cases yet" /></Card></div>
      <div className="mt-6"><h2 className="mb-2 font-display text-xl font-extrabold">Return requests</h2><Card><EmptyBlock icon="package" title="No return requests yet" /></Card></div>
    </>
  );
}

export function AdminTaxes() {
  const [v, setV] = useState<Record<string, string>>({});
  const list = Array.from(new Set(["Nigeria", ...COUNTRIES.map((c) => c[0])]));
  return (
    <>
      <DashTitle sub="VAT overview and the national VAT rates. Merchants cannot edit these rates.">Taxes</DashTitle>
      <div className="mb-5"><StatGrid cols={3}><Stat label="VAT on commission" value={formatMoney(0)} /><Stat label="VAT on advertising" value={formatMoney(0)} /><Stat label="Product VAT released to sellers" value={formatMoney(0)} /></StatGrid></div>
      <Card title="VAT rates by country (%)">
        <p className="text-sm text-muted">A rate applies only to sellers in that country who have switched on VAT-Registered Business. Leave blank for no VAT.</p>
        <div className="grid gap-x-4 sm:grid-cols-3">
          {list.map((c) => (
            <label key={c} className="mt-3 block text-sm text-muted">{c}<input className="fld" type="number" inputMode="decimal" placeholder="0" value={v[c] ?? ""} onChange={(e) => setV({ ...v, [c]: e.target.value })} /></label>
          ))}
        </div>
        <div className="mt-4"><PendingButton>Save VAT rates</PendingButton></div>
      </Card>
      <div className="mt-4"><Card title="VAT on Tòrkárà’s own services">
        <p className="mt-1 text-sm text-muted">Tòrkárà’s commission and advertising fees are stated before VAT. VAT is added at the Nigeria rate above (<b className="text-ink">{SERVICE_VAT_RATE}%</b>) for Nigerian sellers and shown as its own line. It is collected for the government, reported under Platform revenue as VAT to remit, and never counted as revenue. The VAT rate for products is separate and applies only to VAT-registered sellers.</p>
      </Card></div>
    </>
  );
}

export function AdminRevenue() {
  return (
    <>
      <DashTitle sub="Commission and advertising fees are Tòrkárà’s revenue, shown before VAT. Order value belongs to buyers and sellers and is not revenue. VAT is reported separately under Taxes.">Platform revenue</DashTitle>
      <div className="mb-5"><StatGrid><Stat label="Commission earned" value={formatMoney(0)} /><Stat label="Ad revenue" value={formatMoney(0)} /><Stat label="Total revenue" value={formatMoney(0)} /><Stat label="Awaiting payment" value={formatMoney(0)} /></StatGrid></div>
      <div className="grid items-start gap-5 lg:grid-cols-2"><ChartFrame title="Revenue over time" /><Card title="Advertising by status"><DataTable columns={["Status", "Ads", "Amount"]} empty={{ title: "No advertising revenue yet" }} /></Card></div>
    </>
  );
}

export function AdminTransactions() {
  return (
    <>
      <DashTitle sub="Tòrkárà Shield movements across all orders" actions={<PendingButton tone="outline" small>Export CSV</PendingButton>}>Transactions</DashTitle>
      <AdminList tabs={["All", "Shield in", "Released", "Refunds"]} columns={["Order", "Movement", "Party", "Amount"]} empty={{ icon: "receipt", title: "No transactions yet", text: "Payments, releases and refunds appear here." }} />
    </>
  );
}

export function AdminReports() {
  return (
    <>
      <DashTitle sub="One queue for reported listings, sellers, buyer profiles and support messages">Reports and support</DashTitle>
      <FilterTabs label="Status" tabs={["Open", "Closed", "All"].map((t) => [t, t] as const)}>
        {() => <Card><EmptyBlock icon="flag" title="Nothing here." text="Reports and support messages appear here." /></Card>}
      </FilterTabs>
      <h2 className="mb-2 mt-8 font-display text-xl font-extrabold">Help article feedback</h2>
      <Card><DataTable columns={["Article", "Helpful", "Not helpful"]} empty={{ title: "No feedback yet" }} /></Card>
    </>
  );
}

export function AdminAnnouncements() {
  return (
    <>
      <DashTitle sub="Posted from the official Tòrkárà account to every buyer, merchant and distributor inbox. People can read them but cannot reply.">Announcements</DashTitle>
      <div className="grid items-start gap-4 lg:grid-cols-[1fr_1.2fr]">
        <Card title="New announcement">
          <Field label="Title" placeholder="e.g. New: track your orders" />
          <AreaField label="Message" rows={5} placeholder="Write the announcement people will read in their inbox" />
          <div className="mt-4"><PendingButton className="w-full">Post to all inboxes</PendingButton></div>
          <p className="mt-2 text-xs text-muted">Posted from the Tòrkárà account. It appears at the top of every inbox and cannot be replied to.</p>
        </Card>
        <Card title="Posted announcements"><p className="py-4 text-sm text-muted">No announcements posted yet.</p></Card>
      </div>
    </>
  );
}

export const AdminAudit = () => (
  <>
    <DashTitle sub="Every administrative action">Audit log</DashTitle>
    <Card><DataTable columns={["When", "Who", "Action"]} empty={{ title: "No actions recorded yet." }} /></Card>
  </>
);

export function AdminSettings() {
  return (
    <>
      <DashTitle sub="Applies across the whole site">Platform settings</DashTitle>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card title="Top advert line">
          <p className="text-sm text-muted">The line above the header on every page and device. Use it for news such as a flash sale. Leave empty to show the default message.</p>
          <AreaField label="Message" rows={3} placeholder="Scheduled maintenance tonight at 11 PM" />
          <div className="mt-3"><PendingButton>Save advert line</PendingButton></div>
        </Card>
        <Card title="Sales commission">
          <p className="text-sm text-muted">Taken automatically from the item price of each sale when the order is released to the seller. Not taken on refunded orders or on Tòrkárà’s own store. Orders already placed keep the rate they were placed at.</p>
          <label className="mt-2 block text-sm text-muted">Commission rate (%)<input className="fld" inputMode="decimal" defaultValue={COMMISSION_RATE} /></label>
          <div className="mt-3"><PendingButton>Save commission rate</PendingButton></div>
        </Card>
      </div>
      <div className="mt-5"><Card title="Supported markets"><DataTable columns={["Country", "Currency"]} rows={COUNTRIES} render={(c, i) => <tr key={i}><td>{c[0]}</td><td>{c[1]}</td></tr>} empty={{ title: "" }} /></Card></div>
    </>
  );
}

export function OfficialStore() {
  return (
    <>
      <DashTitle sub="Products sold directly by Tòrkárà. They go live at once and show on the Tòrkárà store profile, in search and on the homepage.">Official store</DashTitle>
      <div className="grid items-start gap-4 lg:grid-cols-[1.1fr_1fr]">
        <Card title="Add a product">
          <Field label="Product title" placeholder="e.g. Front brake pad set" />
          <Field label="Part number" placeholder="Manufacturer part number" />
          <div className="grid gap-x-4 sm:grid-cols-2">
            <SelectField label="System category" options={["Select a system category", ...SYSTEMS]} />
            <SelectField label="Vehicle type" options={Object.values(VEHICLE_TYPES)} />
          </div>
          <Field label="Fits vehicles" placeholder="e.g. Toyota Corolla 2014–19; Honda Accord 2008–12" />
          <SelectField label="Condition" options={["New", "Tokunbo (Used)"]} />
          <div className="grid gap-x-4 sm:grid-cols-2"><Field label="Price" type="number" placeholder="0" /><Field label="Stock" type="number" placeholder="0" /></div>
          <AreaField label="Description" rows={4} />
          <div className="mt-4"><PendingButton>Add to Tòrkárà store</PendingButton></div>
        </Card>
        <Card title="Tòrkárà store products"><EmptyBlock icon="store" title="No products yet" text="Products you add appear here." /></Card>
      </div>
    </>
  );
}
