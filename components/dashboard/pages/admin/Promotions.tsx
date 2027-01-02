"use client";
import { SYSTEMS } from "@/lib/content/categories";
import { adminService, settingsService } from "@/lib/admin/services";
import { useAdminSettings } from "@/lib/admin/hooks";
import { Card, DashTitle, EmptyBlock, Stat, StatGrid, SubTabs } from "../../ui";
import { dashHref } from "../../nav";
import { ResourceList } from "../../admin/ResourceList";
import { AdminForm, money, type FormField } from "../../admin/kit";
import { fmtCount, useAdminSummary } from "../../admin/SummaryContext";
import { useRefresh } from "./Lists";

const A = (s: string) => dashHref("admin", s);
const SECTIONS = [["", "Analytics"], ["requests", "Requests"], ["campaigns", "Campaigns"], ["discounts", "Discounts"], ["flash", "Flash sales"], ["coupons", "Coupons"], ["influencers", "Influencers"]] as const;
const Side = ({ title, children }: { title: string; children: React.ReactNode }) => <Card title={title}>{children}</Card>;
const Split = ({ children }: { children: React.ReactNode }) => <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">{children}</div>;
const num = (v: Record<string, string>, ...k: string[]) => Object.fromEntries(k.filter((x) => v[x]?.trim()).map((x) => [x, Number(v[x])]));
const future = (v: string) => (v && new Date(v) < new Date(new Date().toDateString()) ? "Choose today or a later date." : "");

const CAMPAIGN: readonly FormField[] = [
  { name: "name", label: "Campaign name", required: true, maxLength: 80 }, { name: "description", label: "Description", maxLength: 300 },
  { name: "discountType", label: "Discount type", type: "select", required: true, options: [["percent", "Percentage off"], ["fixed", "Fixed amount off"]] },
  { name: "value", label: "Value", type: "number", required: true, min: 1, placeholder: "10" },
  { name: "startsAt", label: "Starts", type: "date", required: true, check: future }, { name: "endsAt", label: "Ends", type: "date", required: true, check: (v, all) => (all.startsAt && v < all.startsAt ? "Ends before it starts." : "") },
  { name: "products", label: "Eligible products", type: "select", required: true, options: [["all", "All fixed-price products"], ...SYSTEMS.map((s) => [s, s] as const)] },
  { name: "sellers", label: "Eligible sellers", type: "select", required: true, options: [["all", "All sellers"], ["merchants", "Merchants only"], ["distributors", "Distributors only"]] },
  { name: "funding", label: "Funded by", type: "select", required: true, options: [["tokara", "Tòrkárà-funded"], ["shared", "Shared"], ["seller", "Seller-funded"]] },
  { name: "sellerShare", label: "Seller share of the cost (%)", type: "number", min: 0, max: 100, placeholder: "50" },
  { name: "budget", label: "Campaign budget (NGN, optional)", type: "number", min: 0, placeholder: "2000000" },
  { name: "schedule", label: "Schedule", type: "select", required: true, options: [["once", "One-off"], ["weekly", "Repeats weekly"]] },
  { name: "banner", label: "Banner style", type: "select", required: true, options: [["sunrise", "Sunrise"], ["mint", "Mint"], ["gold", "Gold"]] },
];
const INFLUENCER: readonly FormField[] = [
  { name: "influencer", label: "Influencer name", required: true, maxLength: 80 }, { name: "handle", label: "Handle", required: true, placeholder: "@name", maxLength: 40, check: (v) => (/^@[A-Za-z0-9_.]{2,}$/.test(v) ? "" : "Start with @ and use letters, numbers, dots or underscores.") },
  { name: "code", label: "Coupon code", required: true, placeholder: "NAME10", maxLength: 24, check: (v) => (/^[A-Za-z0-9]{4,24}$/.test(v) ? "" : "Use 4 to 24 letters and numbers.") },
  { name: "discountPercent", label: "Buyer discount (%)", type: "number", required: true, min: 1, max: 100, placeholder: "10" },
  { name: "target", label: "Target (unique buyers)", type: "number", required: true, min: 1, placeholder: "25" },
  { name: "payoutPerBuyer", label: "Pay-out per unique buyer (NGN)", type: "number", required: true, min: 0, placeholder: "500" },
  { name: "endsAt", label: "Ends", type: "date", required: true, check: future },
];
const COUPON: readonly FormField[] = [
  { name: "code", label: "Coupon code", required: true, placeholder: "WELCOME10", maxLength: 24, check: (v) => (/^[A-Za-z0-9]{4,24}$/.test(v) ? "" : "Use 4 to 24 letters and numbers.") },
  { name: "discountType", label: "Discount type", type: "select", required: true, options: [["percent", "Percentage off"], ["fixed", "Fixed amount off"]] },
  { name: "value", label: "Value (% or NGN)", type: "number", required: true, min: 1, check: (v, all) => (all.discountType === "percent" && Number(v) > 100 ? "A percentage cannot be more than 100." : "") },
  { name: "minimumOrder", label: "Minimum order (optional)", type: "number", min: 0 }, { name: "usageLimit", label: "Usage limit (optional)", type: "number", min: 1 }, { name: "expiresAt", label: "Expiry date (optional)", type: "date", check: future },
];

function Analytics() {
  const p = useAdminSummary().data?.promotions;
  return (
    <>
      <div className="mb-5"><StatGrid>
        <Stat label="Campaigns" value={fmtCount(p?.campaigns)} /><Stat label="Active promotions" value={fmtCount(p?.activePromotions)} /><Stat label="Discounts applied" value={p ? money(p.discountsApplied) : undefined} /><Stat label="Tòrkárà-funded spend" value={p ? money(p.tokaraFunded) : undefined} />
        <Stat label="Seller-funded discounts" value={p ? money(p.sellerFunded) : undefined} /><Stat label="Coupon uses" value={fmtCount(p?.couponUses)} />
      </StatGrid></div>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card title="By promotion type">
          <div className="overflow-x-auto"><table className="dt w-full text-sm" style={{ minWidth: 420 }}><thead><tr><th>Type</th><th>Live</th><th>Orders</th><th>Discount</th><th>Tòrkárà cost</th></tr></thead>
            {p && p.byType.length > 0 && <tbody>{p.byType.map((t) => <tr key={t.type}><td>{t.type}</td><td>{t.live}</td><td>{t.orders}</td><td>{money(t.discount)}</td><td>{money(t.tokaraCost)}</td></tr>)}</tbody>}</table>
            {(!p || p.byType.length === 0) && <p className="py-6 text-center text-sm text-muted">No promotions yet</p>}</div>
        </Card>
        <Card title="Influencers">
          <div className="overflow-x-auto"><table className="dt w-full text-sm" style={{ minWidth: 320 }}><thead><tr><th>Influencer</th><th>Unique buyers</th><th>Sales</th></tr></thead>
            {p && p.influencers.length > 0 && <tbody>{p.influencers.map((t) => <tr key={t.influencer}><td>{t.influencer}</td><td>{t.uniqueBuyers}</td><td>{money(t.sales)}</td></tr>)}</tbody>}</table>
            {(!p || p.influencers.length === 0) && <p className="py-6 text-center text-sm text-muted">No influencers yet</p>}</div>
          <p className="mt-3 text-sm text-muted">Unique buyers count each person once.</p>
        </Card>
      </div>
    </>
  );
}

function Campaigns() {
  const [n, refresh] = useRefresh();
  const S = useAdminSettings();
  const rules = S.data?.discountRules;
  const create = (status: "draft" | "publish") => async (v: Record<string, string>) => {
    const r = await adminService("promotions").create({ ...v, ...num(v, "value", "sellerShare", "budget"), kind: "campaign", status }); refresh(); return r;
  };
  return (
    <Split>
      <div><ResourceList key={n} resource="promotions" fixedFilters={{ kind: "campaign" }} initialTab="all" /></div>
      <Side title="Create a campaign">
        <AdminForm fields={CAMPAIGN} grid="sm:grid-cols-2" permission="campaign.manage" submitLabel="Publish" small resetOnSuccess onSubmit={create("publish")} secondary={{ label: "Save as draft", onSubmit: create("draft") }} />
        <p className="mt-2 text-xs text-muted">Applies automatically. No coupon needed. {rules ? `No product can go above ${rules.absoluteMaxPercent}% off. ` : ""}Shared campaigns split the cost 50/50 unless you change the seller share. Negotiation products never take part.</p>
      </Side>
    </Split>
  );
}

function Discounts() {
  const S = useAdminSettings();
  const initial = S.data ? { maxWithoutApprovalPercent: String(S.data.discountRules.maxWithoutApprovalPercent) } : undefined;
  return (
    <Card>
      <div className="mb-3"><h2 className="font-display font-bold">All discounts on the marketplace</h2>
        <p className="mb-2 text-sm text-muted">Sellers can discount up to this without approval. Above it, and up to {S.data?.discountRules.absoluteMaxPercent ?? 50}%, an admin must approve. Above {S.data?.discountRules.absoluteMaxPercent ?? 50}% is not allowed.</p>
        <AdminForm fields={[{ name: "maxWithoutApprovalPercent", label: "Approval-free discount limit (%)", type: "number", required: true, min: 1, max: 50 }]} initial={initial} grid="" permission="settings.edit" tone="outline" small submitLabel="Save rule"
          onSubmit={(v) => settingsService.save({ discountRules: { maxWithoutApprovalPercent: Number(v.maxWithoutApprovalPercent), absoluteMaxPercent: 50 } })} /></div>
      <ResourceList resource="promotions" fixedFilters={{ kind: "discount" }} bare />
    </Card>
  );
}

function Flash() {
  return (
    <Split>
      <ResourceList resource="flash-sales" />
      <Side title="How Flash Sales works">
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          <li>Sellers choose individual fixed-price products. Flash Sales is not tied to a merchant or an event.</li>
          <li>Each product stays for the time its seller picks, up to seven days.</li>
          <li>Negotiation products can’t take part.</li>
        </ul>
      </Side>
    </Split>
  );
}

function Influencers() {
  const [n, refresh] = useRefresh();
  return (
    <Split>
      <div><ResourceList key={n} resource="influencers" /><p className="mt-3 text-xs text-muted">Unique buyers count each person once, however many orders they place. Cancelled and refunded orders are removed.</p></div>
      <Side title="New influencer campaign">
        <AdminForm fields={INFLUENCER} grid="sm:grid-cols-2" permission="campaign.manage" submitLabel="Create campaign" small resetOnSuccess
          onSubmit={async (v) => { const r = await adminService("influencers").create({ ...v, ...num(v, "discountPercent", "target", "payoutPerBuyer") }); refresh(); return r; }} />
        <p className="mt-2 text-xs text-muted">Creates a unique coupon funded by Tòrkárà. It can’t be combined with promotions.</p>
      </Side>
    </Split>
  );
}

export function AdminCoupons() {
  const [n, refresh] = useRefresh();
  return (
    <Split>
      <ResourceList key={n} resource="coupons" />
      <Side title="Create a coupon code">
        <p className="text-sm text-muted">Tòrkárà funds platform coupons.</p>
        <AdminForm fields={COUPON} grid="" permission="campaign.manage" submitLabel="Create code" resetOnSuccess
          onSubmit={async (v) => { const r = await adminService("coupons").create({ ...v, ...num(v, "value", "minimumOrder", "usageLimit") }); refresh(); return r; }} />
      </Side>
    </Split>
  );
}

export function AdminPromotions({ rest }: { rest: string[] }) {
  const sec = rest[0] ?? "";
  const tabs = SECTIONS.map(([k, l]) => [k === "coupons" ? A("coupons") : A(`promotions${k ? "/" + k : ""}`), l] as const);
  const active = sec === "coupons" ? A("coupons") : A(`promotions${sec ? "/" + sec : ""}`);
  const body = { "": <Analytics />, requests: <ResourceList resource="promotion-requests" initialTab="waiting" />, campaigns: <Campaigns />, discounts: <Discounts />, flash: <Flash />, influencers: <Influencers />, coupons: <AdminCoupons /> }[sec];
  return (
    <>
      <DashTitle sub="One place for campaigns, discounts, flash sales, coupons and influencer codes.">Promotion Management</DashTitle>
      <SubTabs tabs={tabs} active={active} />
      {body ?? <Card><EmptyBlock icon="tag" title="Nothing here" /></Card>}
    </>
  );
}
