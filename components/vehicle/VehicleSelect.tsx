"use client";
import { Req } from "@/components/ui/Req";
import { useState } from "react";
import { VEHICLES } from "@/lib/content/vehicles";
import { VEHICLE_TYPES } from "@/lib/content/categories";

const YEARS = Array.from({ length: 36 }, (_, i) => String(new Date().getFullYear() + 1 - i));

/** Vehicle type / make / model / year selector. Reference lists only; nothing is saved. */
export function VehicleSelect({ withType = true, yearLabel = "Year" }: { withType?: boolean; yearLabel?: string }) {
  const [type, setType] = useState("");
  const [make, setMake] = useState("");
  const makes = Object.keys(VEHICLES[type] ?? {}).sort((a, b) => a.localeCompare(b));
  const models = make ? VEHICLES[type]?.[make] ?? [] : [];
  return (
    <div>
      {withType && (
        <label className="mt-3 block text-sm text-muted">Vehicle type<Req />
          <select className="fld" required value={type} onChange={(e) => { setType(e.target.value); setMake(""); }}>
            <option value="" disabled>Choose a vehicle type</option>
            {Object.entries(VEHICLE_TYPES).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
        </label>
      )}
      <label className="mt-3 block text-sm text-muted">Make
        <select className="fld" value={make} onChange={(e) => setMake(e.target.value)}>
          <option value="">Choose a make</option>
          {makes.map((m) => <option key={m}>{m}</option>)}
        </select>
      </label>
      <label className="mt-3 block text-sm text-muted">Model
        <select className="fld" disabled={!make}><option value="">Choose a model</option>{models.map((m) => <option key={m}>{m}</option>)}</select>
      </label>
      <label className="mt-3 block text-sm text-muted">{yearLabel}
        <select className="fld"><option value="">Choose a year</option>{YEARS.map((y) => <option key={y}>{y}</option>)}</select>
      </label>
    </div>
  );
}
