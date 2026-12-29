"use client";
import Link from "next/link";
import { useState } from "react";
import { SYSTEMS } from "@/lib/content/categories";
import { GhostProductCard } from "@/components/product/ProductCard";
import { VehicleSelect } from "@/components/vehicle/VehicleSelect";
import { dashHref } from "../../nav";
import { Card, DashTitle, DataTable, Field, PendingButton, SelectField, Stat, StatGrid } from "../../ui";
import { FilterTabs } from "../../shared/FilterTabs";
import { Req } from "@/components/ui/Req";
import { ImageGrid, ShipmentMeasurements, SkuField, VehicleTypeField } from "../../shared/forms";

function NewProduct() {
  const [mode, setMode] = useState("fixed");
  return (
    <>
      <DashTitle sub="Merchant · blue tick">Add a product</DashTitle>
      <div className="grid items-start gap-5 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-5">
          <Card title="Product details">
            <Field label="Product title" placeholder="e.g. Front brake pad set" required />
            <Field label="Part number" placeholder="Manufacturer part number" />
            <SkuField />
            <VehicleTypeField />
            <label className="mt-3 block text-sm text-muted">System category<Req /><select className="fld" required defaultValue=""><option value="">Select a system category</option>{SYSTEMS.map((c) => <option key={c}>{c}</option>)}</select></label>
            <p className="mt-1 text-xs text-muted">Vehicle type is the kind of vehicle. System category is the system the part belongs to, such as Braking or Lubrication. Make, model and year below say which vehicles it fits.</p>
            <p className="mt-3 text-sm text-muted">Fits vehicles</p>
            <VehicleSelect yearLabel="From year" withType={false} />
            <SelectField label="To year (optional)" options={["Same year"]} />
            <button type="button" disabled className="btn bl sm mt-3 opacity-60">Add this vehicle</button>
            <SelectField label="Condition" options={["New", "Tokunbo (Used)"]} />
            <ShipmentMeasurements />
            <ImageGrid />
          </Card>
          <Card title="How do you want to sell this product?">
            {[["fixed", "Normal product", "Fixed price. Buyers add it to the cart and pay the listed price."], ["offer", "Negotiation", "Buyers send their own price. You accept, reject or counter, and they can answer your counter."]].map(([v, t, d]) => (
              <label key={v} className="mb-2 flex gap-3 rounded-xl border-2 border-line p-3"><input type="radio" name="lm" checked={mode === v} onChange={() => setMode(v!)} className="mt-1" /><span><b>{t}</b><span className="block text-sm text-muted">{d}</span></span></label>
            ))}
            <div className="grid gap-x-4 sm:grid-cols-2"><Field label="Price (NGN)" type="number" placeholder="0" required /><Field label="Stock" type="number" placeholder="1" required /></div>
            <SelectField label="Ships to" options={["My country only", "Selected countries", "All supported countries"]} />
          </Card>
          <PendingButton>Publish listing</PendingButton>
        </div>
        <Card>
          <p className="text-sm font-bold text-muted">Buyer preview</p>
          <div className="mt-3"><GhostProductCard /></div>
        </Card>
      </div>
    </>
  );
}

export function MerchantInventory({ rest }: { rest: string[] }) {
  if (rest[0] === "new") return <NewProduct />;
  return (
    <>
      <DashTitle sub="Merchant · blue tick" actions={<Link className="btn bs sm" href={dashHref("merchant", "inventory/new")}>Add product</Link>}>Inventory</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="Products" value="0" /><Stat label="Low stock" value="0" /><Stat label="Out of stock" value="0" /><Stat label="Awaiting review" value="0" /></StatGrid></div>
      <FilterTabs label="Filter inventory" tabs={[["all", "All"], ["low", "Low stock"], ["out", "Out of stock"], ["drafts", "In review"]]}>
        {(f) => (
          <Card>
            <DataTable columns={f === "drafts" ? ["Listing", "Price", "Submitted"] : ["Product", "Price", "Stock", "Method", ""]} min={480} empty={{ icon: "layers", title: f === "drafts" ? "Nothing in review" : "No products yet", text: f === "drafts" ? "New listings wait here until Tòrkárà approves them." : "Add your first product to start selling.", cta: f === "drafts" ? undefined : <Link className="btn bs" href={dashHref("merchant", "inventory/new")}>Add product</Link> }} />
          </Card>
        )}
      </FilterTabs>
      <div className="mt-5">
        <Card title="Selling options per product">
          <p className="text-sm text-muted">Offers are negotiation-only, so they replace Buy now on the card.</p>
          <DataTable columns={["Product", "Buy now", "Make offer", "Bulk chat"]} min={480} empty={{ title: "No products yet" }} />
        </Card>
      </div>
    </>
  );
}
