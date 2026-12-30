"use client";
import { useState } from "react";
import { Req } from "@/components/ui/Req";
import { COUNTRIES } from "@/lib/content/countries";
import { SYSTEMS } from "@/lib/content/categories";
import { Field, PendingButton } from "../ui";

const GENDERS = ["Male", "Female", "Prefer not to say"];

function Handle({ label, hint }: { label: string; hint: string }) {
  return (
    <div className="mt-3">
      <label className="block text-sm text-muted">{label}
        <span className="mt-1 flex items-center rounded-xl border-2 border-line bg-panel focus-within:border-brand"><span className="pl-3 font-bold text-muted">@</span><input className="min-w-0 flex-1 bg-transparent p-3 !outline-none focus:!outline-none" maxLength={30} spellCheck={false} autoComplete="off" aria-label={label} onChange={(e) => { e.target.value = e.target.value.toLowerCase().replace(/[^a-z0-9._]/g, ""); }} /></span>
      </label>
      <p className="mt-1 text-xs text-muted">{hint}</p>
    </div>
  );
}

/** Account details for an individual account: everything asked at sign-up. */
export function BuyerAccount() {
  return (
    <div>
      <div className="grid gap-x-4 sm:grid-cols-2"><Field label="First name" placeholder="First name" /><Field label="Last name" placeholder="Last name" /></div>
      <label className="mt-3 block text-sm text-muted">Gender
        <select className="fld" defaultValue=""><option value="">Select gender</option>{GENDERS.map((g) => <option key={g}>{g}</option>)}</select>
      </label>
      <Field label="Email" type="email" placeholder="name@email.com" />
      <Field label="Phone" type="tel" placeholder="+234 800 000 0000" />
      <PendingButton className="mt-4">Save changes</PendingButton>
    </div>
  );
}

/** Account details for a merchant or distributor: owner and business details asked at registration. */
export function SellerAccount({ role }: { role: "merchant" | "distributor" }) {
  return (
    <div>
      <p className="text-sm text-muted">Account type: <b className="text-ink">{role === "merchant" ? "Merchant" : "Distributor"}</b></p>
      <label className="mt-3 block text-sm text-muted">Business name<Req /><input className="fld" maxLength={30} aria-label="Business name" /></label>
      <p className="mt-1 text-xs text-muted">Up to 30 characters. Shown on your store page.</p>
      <div className="grid gap-x-4 sm:grid-cols-2"><Field label="Owner’s first name" placeholder="First name" /><Field label="Owner’s last name" placeholder="Last name" /></div>
      <Handle label="Owner’s username" hint="Your personal username, separate from your store username (set under Storefront)." />
      <Field label="Business email" type="email" placeholder="name@business.com" />
      <Field label="Phone" type="tel" placeholder="+234 800 000 0000" />
      <PendingButton className="mt-4">Save changes</PendingButton>
    </div>
  );
}

/** What a seller chose at registration: parts sold and where they ship. */
export function SellingPrefs() {
  const [cats, setCats] = useState<string[]>([]);
  const [ship, setShip] = useState("");
  const [to, setTo] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const flip = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  return (
    <div className="mt-8 border-t border-line pt-6">
      <h3 className="font-display text-lg font-extrabold">Selling preferences</h3>
      <p className="mt-3 text-sm font-bold">Parts you sell</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {SYSTEMS.map((c) => <button key={c} type="button" aria-pressed={cats.includes(c)} onClick={() => setCats(flip(cats, c))} className={`rounded-full border-2 px-3 py-1.5 text-sm font-bold ${cats.includes(c) ? "border-brand bg-tint" : "border-line"}`}>{c}</button>)}
      </div>
      <p className="mt-5 text-sm font-bold">Which countries do you ship to?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {["My country only", "Selected countries", "All supported countries"].map((s) => <button key={s} type="button" aria-pressed={ship === s} onClick={() => setShip(s)} className={`rounded-full border-2 px-3 py-1.5 text-sm font-bold ${ship === s ? "border-brand bg-tint" : "border-line"}`}>{s}</button>)}
      </div>
      {ship === "Selected countries" && (
        <div className="mt-4">
          <input className="fld" aria-label="Search countries" placeholder="Search countries" value={q} onChange={(e) => setQ(e.target.value)} />
          <p className="mt-2 text-sm text-muted">{to.length} selected</p>
          <ul className="mt-2 max-h-56 overflow-y-auto rounded-xl border border-line bg-panel p-2" aria-label="Countries">
            {COUNTRIES.filter((c) => c[0].toLowerCase().includes(q.toLowerCase())).map((c) => (
              <li key={c[0]}><label className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm"><input type="checkbox" checked={to.includes(c[0])} onChange={() => setTo(flip(to, c[0]))} />{c[0]}</label></li>
            ))}
          </ul>
        </div>
      )}
      <PendingButton className="mt-4">Save selling preferences</PendingButton>
    </div>
  );
}

/** Apps and extensions linked to an individual account. Linking needs the authentication service. */
export function ConnectedApps() {
  return (
    <div className="divide-y divide-line">
      <div className="flex items-center justify-between gap-3 py-3">
        <span className="min-w-0"><b className="block text-sm">Google</b><span className="block text-xs text-muted">Sign in to Tòrkárà with your Google account. <span className="chip">Not connected</span></span></span>
        <PendingButton tone="outline" small>Connect</PendingButton>
      </div>
      <p className="pt-3 text-xs text-muted">Disconnecting an app never deletes your Tòrkárà account or your orders.</p>
    </div>
  );
}
