"use client";
import { Card, DataTable, DashTitle, EmptyBlock, Field, PendingButton, SelectField, ChartFrame } from "../../ui";
import { FilterTabs } from "../../shared/FilterTabs";

const TABS = ["Campaigns", "Ad products", "Bundles", "Rules", "Performance"] as const;
const CAMP = ["Pending", "Payment due", "Live", "Scheduled", "Completed", "Closed", "All"] as const;
const KINDS = ["Banner", "Sponsored search", "Product promotion", "Featured storefront", "Category promotion", "Campaign exposure"];

function Campaigns() {
  return (
    <FilterTabs label="Campaign status" tabs={CAMP.map((t) => [t, t] as const)}>
      {() => <Card><p className="py-6 text-center text-sm text-muted">No campaigns here.</p></Card>}
    </FilterTabs>
  );
}

function Products() {
  return (
    <>
      <Card className="mb-4" title="Create an ad product">
        <p className="text-sm text-muted">Add another placement to sell, for example a premium sponsored search. It uses the same rules and reporting as the others.</p>
        <div className="grid gap-x-4 sm:grid-cols-2 lg:grid-cols-3">
          <SelectField label="Type" options={KINDS.filter((k) => k !== "Banner")} />
          <Field label="Name" />
          <Field label="Price (NGN)" type="number" />
          <Field label="Days" type="number" placeholder="7" />
          <Field label="Slots at a time" type="number" placeholder="4" />
          <Field label="Where it shows" />
        </div>
        <div className="mt-3"><PendingButton small>Create ad product</PendingButton></div>
      </Card>
      <Card><EmptyBlock icon="megaphone" title="No ad products yet" text="Placements, their packages and prices appear here once created. Price changes apply to new purchases only, and a package priced at 0 is hidden from advertisers." /></Card>
    </>
  );
}

function Bundles() {
  return (
    <>
      <Card className="mb-4" title="Create a bundle">
        <p className="text-sm text-muted">Group placements into one package with one price. Banners are not included because they need artwork details.</p>
        <p className="mt-3 text-sm text-muted">Create ad products first, then choose the placements to group.</p>
        <div className="grid gap-x-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Name" /><Field label="Description" /><Field label="Price (NGN)" type="number" /><Field label="Days" type="number" placeholder="7" />
        </div>
        <div className="mt-3"><PendingButton small>Create bundle</PendingButton></div>
      </Card>
      <Card><EmptyBlock icon="layers" title="No bundles yet" /></Card>
    </>
  );
}

function Rules() {
  return (
    <div className="space-y-5">
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card title="Campaign rules">
          <div className="mt-3 grid gap-x-4 sm:grid-cols-3">
            <Field label="Most running or waiting campaigns per advertiser (0 = no limit)" type="number" placeholder="0" />
            <Field label="Sponsored parts shown per search" type="number" placeholder="0" />
            <Field label="Sponsored items on the homepage and category pages" type="number" placeholder="0" />
          </div>
          <p className="mt-4 text-sm font-bold">Pick-your-own bundle discounts (%)</p>
          <div className="mt-1 grid gap-x-4 sm:grid-cols-3">
            {[2, 3, 4].map((n) => <Field key={n} label={`Discount for ${n}${n === 4 ? " or more" : ""} placements`} type="number" placeholder="0" />)}
          </div>
          <div className="mt-3"><PendingButton small>Save rules</PendingButton></div>
        </Card>
        <Card title="Eligibility, always enforced">
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            <li>Only verified, active stores can advertise.</li>
            <li>Only live, in-stock parts from the advertiser’s own store can be promoted.</li>
            <li>Sponsored search only shows parts that match what the buyer searched for.</li>
            <li>Category promotion only shows parts from that category.</li>
            <li>Paying never changes organic results, and never skips these checks.</li>
            <li>Advertising is optional. Tòrkárà takes a commission on each completed sale.</li>
          </ul>
        </Card>
      </div>
      <Card title="Advertisers">
        <p className="text-sm text-muted">Block an account from advertising. Its ads stop showing. Selling is not affected.</p>
        <DataTable columns={["Store", "Type", "Advertising", ""]} empty={{ title: "No merchants or distributors yet" }} />
      </Card>
    </div>
  );
}

export function AdminAdvertising() {
  return (
    <>
      <DashTitle sub="Prices, placements, rules and campaigns. Revenue is under Platform revenue.">Advertising</DashTitle>
      <FilterTabs label="Advertising sections" tabs={TABS.map((t) => [t, t] as const)}>
        {(t) =>
          t === "Campaigns" ? <Campaigns /> : t === "Ad products" ? <Products /> : t === "Bundles" ? <Bundles /> : t === "Rules" ? <Rules /> : (
            <Card title="Campaign performance">
              <p className="mb-3 text-sm text-muted">Real activity on Tòrkárà only. Impressions count once per ad per page view. Offers and orders count only when the buyer clicked the ad first.</p>
              <DataTable columns={["Campaign", "Advertiser", "Placement", "Status", "Fee", "Shown", "Clicks", "CTR", "Offers", "Orders"]} min={900} empty={{ title: "No paid campaigns yet." }} />
              <div className="mt-5 grid gap-5 lg:grid-cols-2"><ChartFrame title="Impressions" /><ChartFrame title="Clicks" /></div>
            </Card>
          )
        }
      </FilterTabs>
    </>
  );
}
