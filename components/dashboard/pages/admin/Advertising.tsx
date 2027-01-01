"use client";
import { adminService } from "@/lib/admin/services";
import { Card, ChartFrame, DashTitle } from "../../ui";
import { FilterTabs } from "../../shared/FilterTabs";
import { ResourceList } from "../../admin/ResourceList";
import { AdminForm, type FormField } from "../../admin/kit";
import { settingsService } from "@/lib/admin/services";
import { useAdminSettings } from "@/lib/admin/hooks";
import { useRefresh } from "./Lists";

const TABS = ["Campaigns", "Ad products", "Bundles", "Rules", "Performance"] as const;
const KINDS = ["Sponsored search", "Product promotion", "Featured storefront", "Category promotion", "Campaign exposure"];

const PRODUCT: readonly FormField[] = [
  { name: "kind", label: "Type", type: "select", required: true, options: KINDS.map((k) => [k, k] as const) },
  { name: "name", label: "Name", required: true, maxLength: 80 },
  { name: "price", label: "Price (NGN)", type: "number", required: true, min: 1 },
  { name: "days", label: "Days", type: "number", required: true, min: 1, max: 365, placeholder: "7" },
  { name: "slots", label: "Slots at a time", type: "number", required: true, min: 1, placeholder: "4" },
  { name: "placement", label: "Where it shows", required: true, maxLength: 120 },
];
const BUNDLE: readonly FormField[] = [
  { name: "name", label: "Name", required: true, maxLength: 80 }, { name: "description", label: "Description", required: true, maxLength: 200 },
  { name: "price", label: "Price (NGN)", type: "number", required: true, min: 1 }, { name: "days", label: "Days", type: "number", required: true, min: 1, max: 365, placeholder: "7" },
];
const num = (v: Record<string, string>, ...k: string[]) => Object.fromEntries(k.map((x) => [x, Number(v[x])]));

function Products() {
  const [n, refresh] = useRefresh();
  return (
    <>
      <Card className="mb-4" title="Create an ad product">
        <p className="text-sm text-muted">Add another placement to sell, for example a premium sponsored search. It uses the same rules and reporting as the others.</p>
        <AdminForm fields={PRODUCT} grid="sm:grid-cols-2 lg:grid-cols-3" permission="campaign.manage" submitLabel="Create ad product" small resetOnSuccess
          onSubmit={async (v) => { const r = await adminService("ad-products").create({ kind: v.kind, name: v.name, placement: v.placement, ...num(v, "price", "days", "slots") }); refresh(); return r; }} />
      </Card>
      <ResourceList key={n} resource="ad-products" />
    </>
  );
}
function Bundles() {
  const [n, refresh] = useRefresh();
  return (
    <>
      <Card className="mb-4" title="Create a bundle">
        <p className="text-sm text-muted">Group placements into one package with one price. Banners are not included because they need artwork details. Create ad products first, then choose the placements to group.</p>
        <AdminForm fields={BUNDLE} grid="sm:grid-cols-2 lg:grid-cols-4" permission="campaign.manage" submitLabel="Create bundle" small resetOnSuccess
          onSubmit={async (v) => { const r = await adminService("ad-bundles").create({ name: v.name, description: v.description, ...num(v, "price", "days") }); refresh(); return r; }} />
      </Card>
      <ResourceList key={n} resource="ad-bundles" />
    </>
  );
}
function Rules() {
  const S = useAdminSettings();
  const a = S.data?.adRules;
  const fields: FormField[] = [
    { name: "maxCampaignsPerAdvertiser", label: "Most running or waiting campaigns per advertiser (0 = no limit)", type: "number", required: true, min: 0 },
    { name: "sponsoredPartsPerSearch", label: "Sponsored parts shown per search", type: "number", required: true, min: 0 },
    { name: "sponsoredItemsPerPage", label: "Sponsored items on the homepage and category pages", type: "number", required: true, min: 0 },
    { name: "two", label: "Bundle discount for 2 placements (%)", type: "number", required: true, min: 0, max: 100 },
    { name: "three", label: "Bundle discount for 3 placements (%)", type: "number", required: true, min: 0, max: 100 },
    { name: "fourOrMore", label: "Bundle discount for 4 or more placements (%)", type: "number", required: true, min: 0, max: 100 },
  ];
  const initial = a ? Object.fromEntries(Object.entries({ maxCampaignsPerAdvertiser: a.maxCampaignsPerAdvertiser, sponsoredPartsPerSearch: a.sponsoredPartsPerSearch, sponsoredItemsPerPage: a.sponsoredItemsPerPage, ...a.bundleDiscounts }).map(([k, v]) => [k, String(v)])) : undefined;
  return (
    <div className="space-y-5">
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card title="Campaign rules">
          <AdminForm fields={fields} initial={initial} grid="sm:grid-cols-3" permission="campaign.manage" submitLabel="Save rules" small
            onSubmit={(v) => settingsService.save({ adRules: { maxCampaignsPerAdvertiser: Number(v.maxCampaignsPerAdvertiser), sponsoredPartsPerSearch: Number(v.sponsoredPartsPerSearch), sponsoredItemsPerPage: Number(v.sponsoredItemsPerPage), bundleDiscounts: { two: Number(v.two), three: Number(v.three), fourOrMore: Number(v.fourOrMore) } } })} />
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
        <p className="mb-3 text-sm text-muted">Block an account from advertising. Its ads stop showing. Selling is not affected.</p>
        <ResourceList resource="advertisers" bare />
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
          t === "Campaigns" ? <ResourceList resource="ad-campaigns" initialTab="pending" /> : t === "Ad products" ? <Products /> : t === "Bundles" ? <Bundles /> : t === "Rules" ? <Rules /> : (
            <>
              <p className="mb-3 text-sm text-muted">Real activity on Tòrkárà only. Impressions count once per ad per page view. Offers and orders count only when the buyer clicked the ad first.</p>
              <ResourceList resource="ad-performance" />
              <div className="mt-5 grid gap-5 lg:grid-cols-2"><ChartFrame title="Impressions" /><ChartFrame title="Clicks" /></div>
            </>
          )
        }
      </FilterTabs>
    </>
  );
}
