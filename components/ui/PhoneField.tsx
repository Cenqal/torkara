"use client";
import { COUNTRIES, flagOf } from "@/lib/content/countries";

/** Phone number with a country selector that shows only the flag and the dialling code. */
export function PhoneField({ id, defaultCountry = "Nigeria", value, onChange, dial, onDial, required }: {
  id: string; defaultCountry?: string; value?: string; onChange?: (v: string) => void; dial?: string; onDial?: (country: string) => void; required?: boolean;
}) {
  return (
    <div className="mt-1 flex gap-2">
      <select className="fld sel !mt-0 !w-[8.75rem] shrink-0" aria-label="Country dialling code" value={dial} defaultValue={dial === undefined ? defaultCountry : undefined} onChange={onDial ? (e) => onDial(e.target.value) : undefined}>
        {COUNTRIES.map((c) => <option key={c[0]} value={c[0]}>{flagOf(c[4])} {c[3]}</option>)}
      </select>
      <input id={id} className="fld !mt-0 min-w-0 flex-1" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="801 234 5678" required={required} value={value} onChange={onChange ? (e) => onChange(e.target.value) : undefined} />
    </div>
  );
}
