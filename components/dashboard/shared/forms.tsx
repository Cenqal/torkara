"use client";
import { useToast } from "@/components/ui/Toast";
import { Req } from "@/components/ui/Req";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Field } from "../ui";
import { VEHICLE_TYPES } from "@/lib/content/categories";

/** Five picture slots (main plus four extras). Files stay in the browser until an upload service exists. */
export function ImageGrid() {
  const [names, setNames] = useState<(string | null)[]>([null, null, null, null, null]);
  const toast = useToast();
  return (
    <div className="mt-3">
      <p className="text-sm text-muted">Product pictures · 4:3, 1200 × 900 px recommended. We fit every picture into the same shape so nothing is stretched or cut off.</p>
      <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {names.map((n, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border-2 border-dashed border-brand/40">
            <label className="block cursor-pointer">
              <div className="flex items-center justify-center bg-tint text-brand" style={{ aspectRatio: "4 / 3" }}>
                {n ? <span className="truncate px-2 text-xs font-bold">{n}</span> : <Icon name="plus" size={22} />}
              </div>
              <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" aria-label={`${n ? "Change" : "Add"} picture ${i + 1}`} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; if (!["image/jpeg", "image/png", "image/webp"].includes(f.type)) { toast.error("Use a JPG, PNG or WebP picture."); return; } if (f.size > 5 * 1024 * 1024) { toast.error("That picture is too large. Use one under 5 MB."); return; } setNames(names.map((x, j) => (j === i ? f.name : x))); toast.info("Picture selected."); }} />
            </label>
            <div className="flex items-center justify-between px-2 py-1.5 text-xs">
              <span className="font-bold">{i ? `Extra ${i}` : "Main"}</span>
              {n && <button type="button" className="font-bold text-spark" onClick={() => setNames(names.map((x, j) => (j === i ? null : x)))}>Remove</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Weight and size of the packed parcel; GIG Logistics prices delivery from these. */
export function ShipmentMeasurements() {
  return (
    <div className="mt-4 rounded-2xl bg-tint p-3">
      <b className="text-sm">Shipment measurements<Req /></b>
      <p className="mt-1 text-xs text-muted">GIG Logistics prices delivery from these. Enter the weight and size of the packed parcel. For example, an alternator packed in its box might be 6.5 kg and 30 × 22 × 22 cm. An engine, a litre of oil and a wiper blade each have their own real measurements.</p>
      <div className="grid grid-cols-2 gap-x-3 sm:grid-cols-4">
        <Field label="Weight (kg)" type="number" placeholder="e.g. 6.5" />
        <Field label="Length (cm)" type="number" placeholder="e.g. 30" />
        <Field label="Width (cm)" type="number" placeholder="e.g. 22" />
        <Field label="Height (cm)" type="number" placeholder="e.g. 22" />
      </div>
      <div className="grid gap-x-4 sm:grid-cols-2">
        <Field label="Units in one package" type="number" placeholder="1" />
        <label className="mt-3 flex items-end gap-2 pb-3 text-sm"><input type="checkbox" />Ship this alone, never packed with other parts</label>
      </div>
      <p className="text-xs text-muted">If one package holds several units (a carton of 4 oil bottles), enter the carton’s weight and size and how many units it holds.</p>
    </div>
  );
}

/** Required on every product listing form: the kind of vehicle the part is for. */
export function VehicleTypeField() {
  return (
    <label className="mt-3 block text-sm text-muted">Vehicle type<Req />
      <select className="fld" required defaultValue="">
        <option value="" disabled>Choose a vehicle type</option>
        {Object.entries(VEHICLE_TYPES).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
      </select>
    </label>
  );
}

/** Optional Stock Keeping Unit, the seller's own code for the product. */
export function SkuField() {
  return <Field label="SKU (optional)" placeholder="Your own stock code, e.g. BP-FR-0142" hint="Stock Keeping Unit. Helps you find this product in your own records." />;
}
