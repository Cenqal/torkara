"use client";
import { useState } from "react";
import { VEHICLE_TYPES, SYSTEMS } from "@/lib/content/categories";
import { Card, DashTitle, DataTable, Field, PendingButton, SelectField, Stat, StatGrid } from "../../ui";
import { ShipmentMeasurements } from "../../shared/forms";

export function DistributorCatalogue() {
  const [adding, setAdding] = useState(false);
  return (
    <>
      <DashTitle sub="Distributor · gold tick" actions={<button type="button" className="btn bs sm" onClick={() => setAdding(!adding)}>{adding ? "Close" : "Add product"}</button>}>Catalogue</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="SKUs" value="0" /><Stat label="In review" value="0" /><Stat label="Low stock" value="0" /><Stat label="Out of stock" value="0" /></StatGrid></div>
      {adding && (
        <Card className="mb-5">
          <b>Add to catalogue</b>
          <div className="grid gap-x-4 sm:grid-cols-2">
            <Field label="Product name" placeholder="e.g. Brake pads" />
            <SelectField label="Category" options={SYSTEMS} />
            <SelectField label="Vehicle type" options={Object.values(VEHICLE_TYPES)} />
            <Field label="Unit price (NGN)" type="number" />
            <Field label="Minimum order quantity" type="number" placeholder="20" />
          </div>
          <ShipmentMeasurements />
          <div className="mt-3 flex gap-2"><PendingButton small>Submit for review</PendingButton><button type="button" className="btn bl sm" onClick={() => setAdding(false)}>Cancel</button></div>
        </Card>
      )}
      <div className="grid items-start gap-5 lg:grid-cols-[1.8fr_1fr]">
        <Card><DataTable columns={["Product", "MOQ", "Tier prices", "Stock", ""]} min={560} empty={{ icon: "book", title: "No products yet", text: "Products you add to your catalogue appear here." }} /></Card>
        <Card title="Upload a price list">
          <label className="mt-3 block rounded-xl border-2 border-dashed border-brand p-6 text-center text-sm font-bold">Choose a CSV file
            <span className="block font-normal text-muted">Columns: SKU, name, MOQ, unit price, weight (kg), length, width, height (cm). Rows without measurements are skipped.</span>
            <input type="file" accept=".csv,text/csv" className="mt-3 text-xs" />
          </label>
          <div className="mt-3"><PendingButton tone="outline" small>Download template</PendingButton></div>
        </Card>
      </div>
    </>
  );
}
