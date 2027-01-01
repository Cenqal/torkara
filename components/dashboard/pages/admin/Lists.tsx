"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { StorefrontSettings } from "../seller-common/Storefront";
import { COUNTRIES } from "@/lib/content/countries";
import { COMMISSION_RATE, SERVICE_VAT_RATE } from "@/lib/content/policy";
import { STAFF_ROLES, STAFF_ROLE_INFO } from "@/lib/staff-roles";
import { useAdminSettings } from "@/lib/admin/hooks";
import { adminService, moderationService, settingsService, staffService } from "@/lib/admin/services";
import { Card, ChartFrame, DashTitle, Stat, StatGrid } from "../../ui";
import { FilterTabs } from "../../shared/FilterTabs";
import { dashHref } from "../../nav";
import { Gate } from "../../StaffAccess";
import { ResourceList } from "../../admin/ResourceList";
import { AdminForm, type FormField } from "../../admin/kit";
import { fmtCount, useAdminSummary } from "../../admin/SummaryContext";
import { money } from "../../admin/kit";

/** Re-mounts its list after a successful create so the new record shows up. */
export function useRefresh() { const [n, setN] = useState(0); return [n, () => setN((x) => x + 1)] as const; }
const Sub = ({ tabs, children }: { tabs: readonly (readonly [string, string])[]; children: (k: string) => ReactNode }) => <FilterTabs label="Section" tabs={tabs}>{children}</FilterTabs>;

/* Remove inappropriate profile content: pick the account and the part; the backend records who and why. */
const MOD_FIELDS: readonly FormField[] = [
  { name: "account", label: "Account", required: true, placeholder: "Username or store link", maxLength: 120 },
  { name: "part", label: "Remove", type: "select", required: true, options: [["bio", "Bio"], ["photo", "Photo"], ["banner", "Banner"]] },
  { name: "reason", label: "Reason", type: "textarea", rows: 2, required: true, maxLength: 500, placeholder: "Shown to the owner", check: (v) => (v.length < 10 ? "Give a reason of at least 10 characters." : "") },
];
function ProfileModeration({ who }: { who: string }) {
  return (
    <Gate action="profile.moderate">
      <div className="mt-5">
        <Card title="Profile content">
          <p className="text-sm text-muted">Remove a bio, photo or banner that breaks the rules. The rest of the {who} stays as it is, and the owner is told why.</p>
          <AdminForm fields={MOD_FIELDS} submitLabel="Remove content" tone="outline" small resetOnSuccess grid="sm:grid-cols-2"
            onSubmit={(v) => moderationService.removeProfilePart(v.account ?? "", v.part as "bio" | "photo" | "banner", v.reason ?? "")} />
        </Card>
      </div>
    </Gate>
  );
}

export const AdminUsers = () => (
  <>
    <DashTitle sub="Every account on the platform">Users</DashTitle>
    <ResourceList resource="users" />
    <ProfileModeration who="profile" />
  </>
);

export const AdminSellers = () => (
  <>
    <DashTitle sub="Review applications, documents and store status">Merchants and distributors</DashTitle>
    <Sub tabs={[["sellers", "Merchants and distributors"], ["applications", "Verification applications"], ["stores", "Storefronts"]]}>
      {(k) => k === "applications" ? <ResourceList resource="applications" /> : k === "stores" ? <ResourceList resource="stores" /> : <ResourceList resource="sellers" />}
    </Sub>
    <ProfileModeration who="store" />
  </>
);

export const AdminListings = () => (
  <>
    <DashTitle sub="Review individual listings. Remove and restore any product. Merchant and distributor listings go live without review.">Listings</DashTitle>
    <ResourceList resource="listings" />
  </>
);

export const AdminOrders = () => (
  <>
    <DashTitle sub="Every order on the platform">Orders</DashTitle>
    <ResourceList resource="orders" />
  </>
);

export function AdminDelivery() {
  const s = useAdminSummary().data?.delivery;
  return (
    <>
      <DashTitle sub="GIG Logistics shipments and product measurements">Delivery</DashTitle>
      <div className="mb-5"><StatGrid><Stat label="Shipments" value={fmtCount(s?.shipments)} /><Stat label="Awaiting pickup" value={fmtCount(s?.awaitingPickup)} /><Stat label="In transit" value={fmtCount(s?.inTransit)} /><Stat label="Measurements to review" value={fmtCount(s?.measurementsToReview)} /></StatGrid></div>
      <h2 className="mb-2 font-display text-xl font-extrabold">Shipments</h2>
      <ResourceList resource="shipments" />
      <h2 className="mb-2 mt-6 font-display text-xl font-extrabold">Product measurements to review</h2>
      <ResourceList resource="measurements" initialTab="to_review" />
    </>
  );
}

export const AdminDisputes = () => (
  <>
    <DashTitle sub="Review the evidence, then decide where the protected payment goes and who pays return delivery">Disputes and returns</DashTitle>
    <h2 className="mb-2 font-display text-xl font-extrabold">Buyer disputes</h2>
    <ResourceList resource="disputes" initialTab="open" />
    <h2 className="mb-2 mt-6 font-display text-xl font-extrabold">Return requests</h2>
    <ResourceList resource="returns" initialTab="requested" />
  </>
);

export function AdminTaxes() {
  const sum = useAdminSummary().data?.tax;
  const settings = useAdminSettings();
  const list = Array.from(new Set(["Nigeria", ...COUNTRIES.map((c) => c[0])]));
  const fields: FormField[] = list.map((c) => ({ name: c, label: c, type: "number", min: 0, max: 100, placeholder: "0" }));
  const initial = Object.fromEntries(Object.entries(settings.data?.vatRates ?? {}).map(([k, v]) => [k, String(v)]));
  return (
    <>
      <DashTitle sub="VAT overview and the national VAT rates. Merchants cannot edit these rates.">Taxes</DashTitle>
      <div className="mb-5"><StatGrid cols={3}><Stat label="VAT on commission" value={sum ? money(sum.vatOnCommission) : undefined} /><Stat label="VAT on advertising" value={sum ? money(sum.vatOnAds) : undefined} /><Stat label="Product VAT released to sellers" value={sum ? money(sum.productVatReleased) : undefined} /></StatGrid></div>
      <Card title="VAT rates by country (%)">
        <AdminForm fields={fields} initial={initial} grid="sm:grid-cols-3" permission="vat.save" submitLabel="Save VAT rates"
          onSubmit={(v) => settingsService.save({ vatRates: Object.fromEntries(Object.entries(v).filter(([, x]) => x.trim() !== "").map(([k, x]) => [k, Number(x)])) })} />
      </Card>
      <div className="mt-4"><Card title="VAT on Tòrkárà’s own services">
        <p className="mt-1 text-sm text-muted">Tòrkárà’s commission and advertising fees are stated before VAT. VAT is added at the Nigeria rate above (<b className="text-ink">{SERVICE_VAT_RATE}%</b>) for Nigerian sellers and shown as its own line. It is collected for the government, reported under Platform revenue as VAT to remit, and never counted as revenue. The VAT rate for products is separate and applies only to VAT-registered sellers.</p>
      </Card></div>
    </>
  );
}

export const AdminTransactions = () => (
  <>
    <DashTitle sub="Tòrkárà Shield movements, wallets and withdrawals across all orders">Transactions</DashTitle>
    <Sub tabs={[["transactions", "Transactions"], ["withdrawals", "Withdrawals"], ["wallets", "Wallets"]]}>
      {(k) => k === "withdrawals" ? <ResourceList resource="withdrawals" /> : k === "wallets" ? <ResourceList resource="wallets" /> : <ResourceList resource="transactions" />}
    </Sub>
  </>
);

export const AdminReports = () => (
  <>
    <DashTitle sub="One queue for reported listings, sellers, buyer profiles and support messages">Reports and support</DashTitle>
    <Sub tabs={[["reports", "Reports"], ["reviews", "Reviews"], ["feedback", "Help article feedback"]]}>
      {(k) => k === "reviews" ? <ResourceList resource="reviews" /> : k === "feedback" ? <ResourceList resource="feedback" /> : <ResourceList resource="reports" initialTab="open" />}
    </Sub>
  </>
);

/** The official Tòrkárà storefront. It only posts announcements; it never lists products. */
export function TorkaraStore() {
  return (
    <>
      <DashTitle sub="The official Tòrkárà store profile that announcements are posted from. It does not list or sell products." actions={<Link className="btn bl sm" href={dashHref("admin", "announcements")}>Post an announcement</Link>}>Tòrkárà store</DashTitle>
      <Card><StorefrontSettings /></Card>
    </>
  );
}

const ANNOUNCE: readonly FormField[] = [
  { name: "title", label: "Title", required: true, maxLength: 100, placeholder: "New: track your orders" },
  { name: "message", label: "Message", type: "textarea", rows: 5, required: true, maxLength: 1000, placeholder: "Write the announcement people will read in their inbox" },
];
export function AdminAnnouncements() {
  const [n, refresh] = useRefresh();
  return (
    <>
      <DashTitle sub="Posted from the official Tòrkárà account to every buyer, merchant and distributor inbox. People can read them but cannot reply.">Announcements</DashTitle>
      <div className="grid items-start gap-4 lg:grid-cols-[1fr_1.2fr]">
        <Card title="New announcement">
          <AdminForm fields={ANNOUNCE} grid="" permission="announcement.post" submitLabel="Post to all inboxes" resetOnSuccess
            onSubmit={async (v) => { const r = await adminService("announcements").create({ title: v.title, message: v.message }); refresh(); return r; }} />
          <p className="mt-2 text-xs text-muted">Posted from the Tòrkárà account. It appears at the top of every inbox and cannot be replied to.</p>
        </Card>
        <Card title="Posted announcements"><ResourceList key={n} resource="announcements" bare /></Card>
      </div>
    </>
  );
}

const INVITE: readonly FormField[] = [
  { name: "email", label: "Staff email", type: "email", required: true, placeholder: "name@torkara.com", maxLength: 120 },
  { name: "role", label: "Role", type: "select", required: true, options: STAFF_ROLES.map((r) => [r, STAFF_ROLE_INFO[r].label] as const) },
];
export function AdminStaff() {
  const [n, refresh] = useRefresh();
  return (
    <>
      <DashTitle sub="Staff accounts and their roles. Roles are fixed sets of permissions; access cannot be customised per person.">Staff</DashTitle>
      <Gate action="staff.assign">
        <div className="mb-5"><Card title="Invite a staff member">
          <AdminForm fields={INVITE} submitLabel="Send invitation" resetOnSuccess onSubmit={async (v) => { const r = await staffService.invite(v.email ?? "", v.role ?? ""); refresh(); return r; }} />
          <ul className="mt-3 space-y-1 text-sm text-muted">{STAFF_ROLES.map((r) => <li key={r}><b className="text-ink">{STAFF_ROLE_INFO[r].label}:</b> {STAFF_ROLE_INFO[r].about}</li>)}</ul>
        </Card></div>
      </Gate>
      <ResourceList key={n} resource="staff" />
    </>
  );
}

export const AdminAudit = () => (
  <>
    <DashTitle sub="Every administrative action, recorded by the server with who did it, when and why">Audit log</DashTitle>
    <ResourceList resource="audit" />
  </>
);

export function AdminSettings() {
  const S = useAdminSettings();
  const code = String(COMMISSION_RATE);
  const initial = { commissionRate: S.data ? String(S.data.commissionRate) : code };
  const fields: FormField[] = [
    { name: "commissionRate", label: "Commission rate (%)", type: "number", required: true, min: 0, max: 100 },
    { name: "reason", label: "Reason for the change", type: "textarea", rows: 2, required: true, maxLength: 300, check: (v) => (v.length < 10 ? "Give a reason of at least 10 characters." : "") },
  ];
  return (
    <>
      <DashTitle sub="Applies across the whole site">Platform settings</DashTitle>
      <div className="grid items-start gap-5 lg:max-w-xl">
        <Card title="Sales commission">
          <p className="text-sm text-muted">Taken automatically from the item price of each sale when the order is released to the seller. Not taken on refunded orders. Orders already placed keep the rate they were placed at.</p>
          <AdminForm fields={fields} initial={initial} grid="" permission="settings.edit" submitLabel="Save commission rate"
            onSubmit={(v) => settingsService.save({ commissionRate: Number(v.commissionRate) }, v.reason)} />
        </Card>
      </div>
      <div className="mt-5"><Card title="Supported markets">
        <div className="overflow-x-auto"><table className="dt w-full text-sm" style={{ minWidth: 320 }}><thead><tr><th>Country</th><th>Currency</th></tr></thead>
          <tbody>{COUNTRIES.map((c) => <tr key={c[0]}><td>{c[0]}</td><td>{c[1]}</td></tr>)}</tbody></table></div>
      </Card></div>
    </>
  );
}

export function AdminRevenue() {
  const r = useAdminSummary().data?.revenue;
  return (
    <>
      <DashTitle sub="Commission and advertising fees are Tòrkárà’s revenue, shown before VAT. Order value belongs to buyers and sellers and is not revenue. VAT is reported separately under Taxes.">Platform revenue</DashTitle>
      <div className="mb-5"><StatGrid><Stat label="Commission earned" value={r ? money(r.commission) : undefined} /><Stat label="Ad revenue" value={r ? money(r.ads) : undefined} /><Stat label="Total revenue" value={r ? money(r.total) : undefined} /><Stat label="Awaiting payment" value={r ? money(r.awaitingPayment) : undefined} /></StatGrid></div>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <ChartFrame title="Revenue over time" />
        <Card title="Advertising by status">
          <div className="overflow-x-auto"><table className="dt w-full text-sm" style={{ minWidth: 320 }}><thead><tr><th>Status</th><th>Ads</th><th>Amount</th></tr></thead>
            {r && r.adsByStatus.length > 0 && <tbody>{r.adsByStatus.map((a) => <tr key={a.status}><td>{a.status}</td><td>{a.ads}</td><td>{money(a.amount)}</td></tr>)}</tbody>}</table>
            {(!r || r.adsByStatus.length === 0) && <p className="py-6 text-center text-sm text-muted">No advertising revenue yet</p>}</div>
        </Card>
      </div>
    </>
  );
}
