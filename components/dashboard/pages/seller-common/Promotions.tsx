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
          <DataTable columns={["Promotion", "Owner", "Applies to", "Value", "Funding", "Dates", "Status", ""]} min={820} empty={{ icon: "tag", title: "Nothing here yet", text: "Promotions you create appear here." }} />
        </Card>
        <Card title="Create a promotion">
          <label className="mt-3 block text-sm text-muted">Type<select className="fld" value={t} onChange={(e) => setT(e.target.value)}>{TYPES.map((x) => <option key={x}>{x}</option>)}</select></label>
          {t === "Product discount" && <SelectField label="Product" options={["No fixed-price products"]} disabled />}
          {flash && (
            <>
              <SelectField label="Flash-sale event" options={["No open events"]} disabled />
              <fieldset className="mt-3"><legend className="text-sm text-muted">Products</legend><p className="text-sm text-muted">No fixed-price products.</p></fieldset>
            </>
          )}
          <div className="grid gap-x-4 sm:grid-cols-2">
            {!flash && <SelectField label="Discount type" options={["Percentage off", "Fixed amount off"]} />}
            <Field label={flash ? "Discount (%)" : "Value"} type="number" placeholder="10" />
            {!flash && <><Field label="Starts" type="date" /><Field label="Ends" type="date" /></>}
          </div>
          <p className="mt-2 text-xs text-muted">{flash ? "Needs Tòrkárà approval. Sale times come from the event." : "Starts automatically. You fund the discount, so your settlement is reduced by it."} Only one promotion applies to a product at a time.</p>
          <PendingButton className="mt-3">{flash ? "Submit for approval" : "Create promotion"}</PendingButton>
        </Card>
      </div>
    </>
  );
}
