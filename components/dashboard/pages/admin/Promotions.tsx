"use client";
import { formatMoney } from "@/lib/format";
import { SYSTEMS } from "@/lib/content/categories";
import { Card, DataTable, DashTitle, EmptyBlock, Field, PendingButton, SelectField, Stat, StatGrid, SubTabs } from "../../ui";
import { FilterTabs } from "../../shared/FilterTabs";
import { dashHref } from "../../nav";

const A = (s: string) => dashHref("admin", s);
const SECTIONS = [["", "Analytics"], ["requests", "Requests"], ["campaigns", "Campaigns"], ["discounts", "Discounts"], ["flash", "Flash sales"], ["coupons", "Coupons"], ["influencers", "Influencers"]] as const;
const PROMO_COLS = ["Promotion", "Owner", "Applies to", "Value", "Funding", "Dates", "Status", ""];
const NONE = <p className="py-6 text-center text-sm text-muted">Nothing here yet.</p>;
const MAX_PCT = 50;
const Side = ({ title, children }: { title: string; children: React.ReactNode }) => <Card title={title}>{children}</Card>;
const Split = ({ children }: { children: React.ReactNode }) => <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">{children}</div>;

function Analytics() {
  return (
    <>
      <div className="mb-5"><StatGrid><Stat label="Campaigns" value="0" /><Stat label="Active promotions" value="0" /><Stat label="Discounts applied" value={formatMoney(0)} /><Stat label="Tòrkárà-funded spend" value={formatMoney(0)} /><Stat label="Seller-funded discounts" value={formatMoney(0)} /><Stat label="Coupon uses" value="0" /><Stat label="Flash-sale orders" value="0" /><Stat label="Influencer unique buyers" value="0" /></StatGrid></div>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card title="Who funds the discounts">
          <div className="mt-3 h-4 overflow-hidden rounded-full bg-tint" role="img" aria-label="No discounts yet" />
          <p className="mt-2 flex justify-between text-sm"><span><span className="mr-1 inline-block h-2 w-2 rounded-full bg-spark" />Tòrkárà {formatMoney(0)}</span><span><span className="mr-1 inline-block h-2 w-2 rounded-full bg-brand" />Sellers {formatMoney(0)}</span></p>
          <h2 className="mb-2 mt-5 font-display font-bold">By promotion type</h2>
          <DataTable columns={["Type", "Live", "Orders", "Discount", "Tòrkárà cost"]} empty={{ title: "No promotions yet" }} />
        </Card>
        <Card title="Influencers">
          <DataTable columns={["Influencer", "Unique buyers", "Sales"]} empty={{ title: "No influencers yet" }} />
          <p className="mt-3 text-sm text-muted">Attributed sales {formatMoney(0)}. Unique buyers count each person once.</p>
        </Card>
      </div>
    </>
  );
}

function Requests() {
  return (
    <>
      <Card title="Waiting for review"><p className="py-6 text-center text-sm text-muted">No requests to review.</p></Card>
    </>
  );
}

function Campaigns() {
  return (
    <Split>
      <Card title="All campaigns">{NONE}</Card>
      <Side title="Create a campaign">
        <Field label="Campaign name" /><Field label="Description" />
        <div className="grid gap-x-4 sm:grid-cols-2">
          <SelectField label="Discount type" options={["Percentage off", "Fixed amount off"]} />
          <Field label="Value" type="number" placeholder="10" />
          <Field label="Starts" type="date" /><Field label="Ends" type="date" />
        </div>
        <SelectField label="Eligible products" options={["All fixed-price products", ...SYSTEMS]} />
        <SelectField label="Eligible sellers" options={["All sellers", "Merchants only", "Distributors only"]} />
        <SelectField label="Funded by" options={["Tòrkárà-funded", "Shared", "Seller-funded"]} />
        <Field label="Seller share of the cost (%)" type="number" placeholder="50" />
        <div className="grid gap-x-4 sm:grid-cols-2"><Field label="Campaign budget (NGN, optional)" type="number" placeholder="2000000" /><SelectField label="Schedule" options={["One-off", "Repeats weekly"]} /></div>
        <SelectField label="Banner style" options={["Sunrise", "Mint", "Gold"]} />
        <p className="mt-2 text-xs text-muted">Applies automatically. No coupon needed. Capped at {MAX_PCT}% off per product. Shared campaigns split the cost 50/50 unless you change the seller share. Negotiation products never take part.</p>
        <div className="mt-3 flex gap-2"><PendingButton small tone="outline">Save as draft</PendingButton><PendingButton small>Publish</PendingButton></div>
      </Side>
    </Split>
  );
}

function Discounts() {
  return (
    <Card>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display font-bold">All discounts on the marketplace</h2>
        <div className="flex items-end gap-2"><label className="block text-sm text-muted">Max discount allowed (%)<input className="fld" type="number" defaultValue={MAX_PCT} /></label><PendingButton small tone="outline" className="mb-0.5">Save rule</PendingButton></div>
      </div>
      <FilterTabs label="Discount status" tabs={["All", "Active", "Scheduled", "Paused", "Completed"].map((t) => [t, t] as const)}>
        {() => <DataTable columns={PROMO_COLS} min={820} empty={{ title: "Nothing here yet." }} />}
      </FilterTabs>
    </Card>
  );
}

function Flash() {
  return (
    <Split>
      <Card title="Flash-sale events">
        <p className="py-4 text-sm text-muted">No flash-sale events yet.</p>
        <h2 className="mb-2 mt-3 font-display font-bold">Submissions and live sales</h2>
        <DataTable columns={["Seller", "Products", "Discount", "Funding", "Status", "Featured", ""]} min={720} empty={{ title: "No submissions yet." }} />
      </Card>
      <Side title="Create an event">
        <Field label="Event name" /><Field label="Starts" type="datetime-local" /><Field label="Ends" type="datetime-local" />
        <Field label="Minimum discount to join (%)" type="number" placeholder="10" />
        <p className="mt-2 text-xs text-muted">Sellers join with fixed-price products only. Negotiation products can’t take part.</p>
        <div className="mt-3"><PendingButton small>Create event</PendingButton></div>
      </Side>
    </Split>
  );
}

function Influencers() {
  return (
    <Split>
      <Card title="Influencer campaigns">
        <DataTable columns={["Influencer", "Code", "Target", "Unique buyers", "Orders", "Sales", "Discount cost", "Pay-out", "Status"]} min={900} empty={{ title: "No influencer campaigns yet" }} />
        <p className="mt-3 text-xs text-muted">Unique buyers count each person once, however many orders they place. Cancelled and refunded orders are removed.</p>
      </Card>
      <Side title="New influencer campaign">
        <Field label="Influencer name" /><Field label="Handle" placeholder="@name" /><Field label="Coupon code" placeholder="NAME10" />
        <div className="grid gap-x-4 sm:grid-cols-2"><Field label="Buyer discount (%)" type="number" placeholder="10" /><Field label="Target (unique buyers)" type="number" placeholder="25" /><Field label="Pay-out per unique buyer (NGN)" type="number" placeholder="500" /><Field label="Ends" type="date" /></div>
        <p className="mt-2 text-xs text-muted">Creates a unique coupon funded by Tòrkárà. It can’t be combined with promotions.</p>
        <div className="mt-3"><PendingButton small>Create campaign</PendingButton></div>
      </Side>
    </Split>
  );
}

export function AdminCoupons() {
  return (
    <Split>
      <Card title="All coupons"><DataTable columns={["Code", "Discount", "Minimum", "Used", "Expires", "Status", ""]} min={640} empty={{ icon: "tag", title: "No coupon codes yet", text: "Platform coupon codes appear here." }} /></Card>
      <Side title="Create a coupon code">
        <p className="text-sm text-muted">Tòrkárà funds platform coupons.</p>
        <Field label="Coupon code" placeholder="e.g. WELCOME10" />
        <SelectField label="Discount type" options={["Percentage off", "Fixed amount off"]} />
        <Field label="Value (% or NGN)" type="number" />
        <Field label="Minimum order (optional)" type="number" />
        <Field label="Usage limit (optional)" type="number" />
        <Field label="Expiry date (optional)" type="date" />
        <div className="mt-4"><PendingButton>Create code</PendingButton></div>
      </Side>
    </Split>
  );
}

export function AdminPromotions({ rest }: { rest: string[] }) {
  const sec = rest[0] ?? "";
  const tabs = SECTIONS.map(([k, l]) => [k === "coupons" ? A("coupons") : A(`promotions${k ? "/" + k : ""}`), l] as const);
  const active = sec === "coupons" ? A("coupons") : A(`promotions${sec ? "/" + sec : ""}`);
  const body = { "": <Analytics />, requests: <Requests />, campaigns: <Campaigns />, discounts: <Discounts />, flash: <Flash />, influencers: <Influencers />, coupons: <AdminCoupons /> }[sec];
  return (
    <>
      <DashTitle sub="One place for campaigns, discounts, flash sales, coupons and influencer codes.">Promotion Management</DashTitle>
      <SubTabs tabs={tabs} active={active} />
      {body ?? <Card><EmptyBlock icon="tag" title="Nothing here" /></Card>}
    </>
  );
}
