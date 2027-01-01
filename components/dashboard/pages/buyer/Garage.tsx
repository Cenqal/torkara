"use client";
import { useState } from "react";
import { Card, DashTitle } from "../../ui";
import { AccountList } from "../../account/Account";
import { AdminForm, type FormField } from "../../admin/kit";
import { accountService } from "@/lib/account/services";
import { VEHICLES } from "@/lib/content/vehicles";
import { VEHICLE_TYPES } from "@/lib/content/categories";

const YEARS = Array.from({ length: 36 }, (_, i) => String(new Date().getFullYear() + 1 - i));

/** My garage: saved vehicles (GET/POST/DELETE /me/vehicles). The vehicle only shows once the server has saved it. */
export function Garage() {
  const [n, setN] = useState(0);
  const [type, setType] = useState("");
  const [make, setMake] = useState("");
  const makes = Object.keys(VEHICLES[type] ?? {}).sort((a, b) => a.localeCompare(b));
  const models = make ? VEHICLES[type]?.[make] ?? [] : [];
  const fields: readonly FormField[] = [
    { name: "vehicleType", label: "Vehicle type", type: "select", required: true, options: Object.entries(VEHICLE_TYPES) as [string, string][] },
    { name: "make", label: "Make", type: "select", required: true, options: makes.map((m) => [m, m] as const) },
    { name: "model", label: "Model", type: "select", required: true, options: models.map((m) => [m, m] as const) },
    { name: "year", label: "Year", type: "select", required: true, options: YEARS.map((y) => [y, y] as const) },
    { name: "vin", label: "VIN or frame number", maxLength: 17, placeholder: "17 characters, such as JTDBR32E720012345", check: (v) => (v && !/^[A-HJ-NPR-Z0-9]{17}$/i.test(v) ? "A VIN has 17 letters and numbers (no I, O or Q)." : "") },
  ];
  return (
    <>
      <DashTitle sub="Save your vehicles to see parts that fit.">My garage</DashTitle>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <div className="min-w-0"><AccountList key={n} role="buyer" resource="vehicles" /></div>
        <div className="min-w-0 space-y-5">
          <Card title="Add a vehicle">
            <div onChange={(e) => {
              const t = e.target as unknown as HTMLSelectElement;
              if (t.id === "af-vehicleType") { setType(t.value); setMake(""); } else if (t.id === "af-make") setMake(t.value);
            }}>
              <AdminForm fields={fields} grid="" submitLabel="Save vehicle" resetOnSuccess
                onSubmit={async (v) => { await accountService("vehicles").create({ ...v, year: Number(v.year), vin: v.vin || undefined }); setN((x) => x + 1); return { message: "Vehicle saved." }; }} />
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
