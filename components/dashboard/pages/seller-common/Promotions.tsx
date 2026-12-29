"use client";
import { useState } from "react";
import { Card, DashTitle, DataTable, Field, PendingButton, SelectField, Stat, StatGrid } from "../../ui";

const TYPES = ["Product discount", "Store-wide promotion", "Flash sale"];

export function SellerPromotions() {
  const [t, setT] = useState(TYPES[0]!);
  const flash = t === "Flash sale";
  return (
    <>
      <DashTitle sub="Discounts, store-wide offers and flash sales for your products.">Promotions</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="Active" value="0" /><Stat label="Scheduled" value="0" /><Stat label="Awaiting approval" value="0" /><Stat label="Completed" value="0" /></StatGrid></div>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <Card title="Your promotions">
          <DataTable columns={["Promotion", "Owner", "Applies to", "Value", "Funding", "Dates", "Status", ""]} min={820} empty={{ icon: "tag", title: "Nothing here yet", }} />
        </Card>
        <Card title="Create a promotion">
          <label className="mt-3 block text-sm text-muted">Type<select className="fld" value={t} onChange={(e) => setT(e.target.value)}>{TYPES.map((x) => <option key={x}>{x}</option>)}</select></label>
          {t === "Product discount" && <SelectField label="Product" options={["No fixed-price products"]} disabled />}
          {flash && (
            <fieldset className="mt-3">
              <legend className="text-sm text-muted">Fixed-price products</legend>
              <p className="mt-1 text-sm text-muted">Pick the products to put in Flash Sales. Choose how long each one stays, from 1 to 7 days.</p>
              <div className="mt-2 rounded-xl border border-line"><div className="flex items-center justify-between gap-3 border-b border-line bg-tint px-3 py-2 text-xs font-bold text-muted"><span>Product</span><span>Days in Flash Sales (max 7)</span></div><p className="px-3 py-4 text-sm text-muted">No fixed-price products yet.</p></div>
            </fieldset>
          )}
          <div className="grid gap-x-4 sm:grid-cols-2">
            {!flash && <SelectField label="Discount type" options={["Percentage off", "Fixed amount off"]} />}
            <Field label={flash ? "Discount (%)" : "Value"} type="number" placeholder="10" />
            {!flash && <><Field label="Starts" type="date" /><Field label="Ends" type="date" /></>}
          </div>
          <p className="mt-2 text-xs text-muted">{flash ? "Each product keeps its own time in Flash Sales, up to seven days. Negotiation products can’t take part." : "Starts automatically. You fund the discount, so your settlement is reduced by it."} Only one promotion applies to a product at a time.</p>
          <PendingButton className="mt-3">{flash ? "Add to Flash Sales" : "Create promotion"}</PendingButton>
        </Card>
      </div>
    </>
  );
}
