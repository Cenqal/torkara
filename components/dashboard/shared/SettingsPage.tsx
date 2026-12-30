"use client";
import { CommunitySettings, ProfileVisibility, StorefrontSettings } from "../pages/seller-common/Storefront";
import { ProfileEditor } from "@/components/profile/ProfileEditor";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Req } from "@/components/ui/Req";
import { Icon } from "@/components/ui/Icon";
import { COUNTRIES, flagOf } from "@/lib/content/countries";
import { LEGAL } from "@/lib/content/legal";
import { NG_STATES } from "@/lib/content/ng-states";
import { dashHref, type DashRole } from "../nav";
import { AreaField, Field, PendingButton, SelectField, ToggleRow, DashTitle } from "../ui";

type Sec = { k: string; t: string; ic: string; sm: string };

function sections(role: DashRole): Sec[] {
  const seller = role !== "buyer";
  const s = (k: string, t: string, ic: string, sm: string): Sec => ({ k, t, ic, sm });
  return [
    s("account", "Account", "user", "Your name, email and phone"),
    s("addresses", "Addresses", "map-pin", "Delivery and pickup addresses"),
    ...(seller ? [s("storefront", "Storefront", "store", "Logo, banner, link and bio"), s("community", "Community", "users", "Followers and following")] : [s("profile", "Public profile", "users", "Character, banner and link"), s("nin", "Identity (NIN)", "badge-check", "Enter your NIN to verify your identity")]),
    s("prefs", "Preferences", "globe", "Language, country and currency"),
    ...(seller ? [s("business", "Verification", "badge-check", "Business verification status")] : []),
    s("privacy", seller ? "Privacy and data" : "Your data and account", "shield", seller ? "Profile visibility, your data" : "Download or close"),
    ...(seller ? [s("vat", "VAT registration", "receipt", "Not VAT-registered")] : []),
    s("payments", "Payments and payouts", "wallet", "0 of 2 accounts · PIN not set"),
    s("notifications", "Notifications", "bell", "Choose what you hear about"),
    s("security", "Security", "shield", "Two-step is off"),
    s("legal", "Terms and consent", "badge-check", "The terms for this account"),
  ];
}

function Body({ role, k }: { role: DashRole; k: string }): [string, string, ReactNode] {
  const seller = role !== "buyer";
  switch (k) {
    case "addresses":
      return ["Addresses", "Where we deliver your orders and where your parts are collected from.", <Addresses key="a" seller={seller} />];
    case "storefront":
      return ["Storefront", "Manage how your store looks to buyers on Tòrkárà.", <StorefrontSettings key="sf" />];
    case "community":
      return ["Community", "Who follows your store, and the stores you follow.", <CommunitySettings key="cm" />];
    case "profile":
      return ["Public profile", "", <ProfileEditor key="p" />];
    case "nin":
      return seller
        ? ["Verification", "Merchants and distributors are verified through business verification.", <Link key="n" className="btn bs" href={dashHref(role, "settings/business")}>Go to Verification</Link>]
        : ["Identity (NIN)", "Verify your own identity with your National Identification Number.", (
            <div key="n">
              <p className="text-sm text-muted">Your NIN is the 11-digit number on your National Identification Number slip or NIN card. This is your own verification, so use your own NIN.</p>
              <p className="mt-2 rounded-xl bg-tint p-3 text-sm">Why we ask: verifying your identity helps keep Tòrkárà safe and reduces fraud, which makes buying on the platform better for you. See our <Link className="font-bold text-brand underline" href="/legal/terms">Terms</Link> and <Link className="font-bold text-brand underline" href="/legal/privacy">Privacy Policy</Link>.</p>
              <Field label="NIN (11 digits)" placeholder="00000000000" />
              <PendingButton className="mt-4">Verify NIN</PendingButton>
            </div>
          )];
    case "prefs":
      return ["Preferences", "Language, country and currency for browsing Tòrkárà.", (
        <div key="f">
          <SelectField label="Language" options={["English", "Français", "Español", "العربية"]} />
          <div className="grid gap-x-4 sm:grid-cols-2">
            <label className="mt-3 block text-sm text-muted">Country
              <select className="fld" defaultValue=""><option value="">Select country</option>{COUNTRIES.map((c) => <option key={c[0]} value={c[0]}>{flagOf(c[4])} {c[0]}</option>)}</select>
            </label>
            <label className="mt-3 block text-sm text-muted">Currency
              <select className="fld" defaultValue=""><option value="">Set from country</option>{Array.from(new Map(COUNTRIES.map((c) => [c[1], c[2]])).entries()).map(([code, name]) => <option key={code} value={code}>{code} · {name}</option>)}</select>
            </label>
          </div>
          <PendingButton className="mt-4">Save language</PendingButton>
          <p className="mt-3 text-xs text-muted">Country and currency apply across the whole marketplace straight away.</p>
        </div>
      )];
    case "business":
      return ["Verification", "Decisions come from our verification team.", (
        <div key="b" className="text-sm"><p>Verification: <b>Not submitted</b></p><p className="mt-1">Store: <b>Not active</b></p><Link href="/seller/requirements" className="mt-3 inline-block font-extrabold text-brand">Documents needed in your country</Link></div>
      )];
    case "privacy":
      return [seller ? "Privacy and data" : "Your data and account", seller ? "Choose who can see your store, get a copy of your data or ask us to close your account." : "Get a copy of your data or ask us to close your account.", (
        <div key="d">
          {seller && <><ProfileVisibility /><h3 className="mt-8 border-t border-line pt-6 font-display text-lg font-extrabold">Your data and account</h3></>}
          <PendingButton small className={seller ? "mt-4" : ""}>Download my data</PendingButton>
          <h3 className="mt-6 font-bold">Close account</h3>
          <p className="mt-2 text-sm text-muted">Open orders must finish and your wallet must be empty before an account can close.</p>
          <Field label="Why are you leaving?" placeholder="Tell us briefly" />
          <PendingButton tone="outline" small className="mt-3">Request account closure</PendingButton>
        </div>
      )];
    case "vat":
      return ["VAT registration", "Switch this on only if your business is registered for VAT.", (
        <div key="v" className="flex items-center justify-between gap-4 py-3">
          <span><b className="block text-sm">VAT-Registered Business</b><span className="block text-xs text-muted">No VAT is added to your parts. The rate that applies to your country is set by Tòrkárà.</span></span>
          <span role="switch" aria-checked="false" aria-label="VAT-Registered Business" className="btn bl sm opacity-60">Off</span>
        </div>
      )];
    case "payments":
      return ["Payments and payouts", "Where your money goes, and the PIN that protects it.", (
        <div key="m">
          <h3 className="font-display text-base font-bold">Withdrawal accounts</h3>
          <p className="mb-3 text-sm text-muted">Save up to 2 accounts. You pick one in your wallet when you withdraw. <b>0 of 2 used</b></p>
          <div className="rounded-xl border-2 border-dashed border-brand p-4">
            <b>Add an account</b>
            <SelectField label="Bank" options={["", "Access Bank", "GTBank", "Zenith Bank", "First Bank", "UBA"]} />
            <Field label="Account number or IBAN" />
            <Field label="Account holder name" />
            <PendingButton className="mt-4">Save account</PendingButton>
          </div>
          <h3 className="mt-6 font-display text-base font-bold">Wallet PIN</h3>
          <p className="text-sm text-muted">Your 4-digit PIN approves every withdrawal and wallet purchase. <span className="chip">Not set</span></p>
          <Link href={dashHref(role, "wallet/setup")} className="btn bs mt-3">Set up your wallet PIN</Link>
        </div>
      )];
    case "notifications":
      return ["Notifications", "Pick what you want to be told about.", (
        <div key="t" className="divide-y divide-line">
          {role === "buyer" ? (
            <><ToggleRow title="Order updates" text="Shipping and delivery" /><ToggleRow title="Offers and counters" text="When a seller replies to your offer" /><ToggleRow title="Messages" /><ToggleRow title="Wallet activity" text="Deposits and withdrawals" /></>
          ) : (
            <><ToggleRow title="New orders" /><ToggleRow title={role === "merchant" ? "Offers to answer" : "Quote requests"} /><ToggleRow title="Messages" /><ToggleRow title="Reviews" text="When a buyer rates you" /><ToggleRow title="Wallet activity" text="Payouts and withdrawals" /></>
          )}
        </div>
      )];
    case "security":
      return ["Security", "Keep your account and money safe.", (
        <div key="s"><div className="divide-y divide-line"><ToggleRow title="Two-step verification" text="Ask for a code when you sign in" /></div><PendingButton tone="outline" small className="mt-3">Change password</PendingButton></div>
      )];
    case "legal":
      return ["Terms and consent", "The terms you have accepted for this account.", (
        <ul key="l" className="divide-y divide-line">
          {Object.entries(LEGAL).map(([slug, d]) => (
            <li key={slug} className="flex items-center justify-between gap-3 py-3 text-sm"><Link href={`/legal/${slug}`} className="font-bold text-brand">{d[0]}</Link><span className="text-muted">Not yet accepted</span></li>
          ))}
        </ul>
      )];
    default:
      return ["Account", "", (
        <div key="c">
          <Field label="Full name" placeholder="Your name" />
          <Field label="Email" type="email" placeholder="name@email.com" />
          <Field label="Phone" type="tel" placeholder="+234 800 000 0000" />
          <PendingButton className="mt-4">Save changes</PendingButton>
        </div>
      )];
  }
}

function Addresses({ seller }: { seller: boolean }) {
  const [country, setCountry] = useState("Nigeria");
  const [st, setSt] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [street, setStreet] = useState("");
  const [same, setSame] = useState(false);
  const [p, setP] = useState({ st: "", city: "", area: "", street: "" });
  const ng = country === "Nigeria";
  const setPk = (k: keyof typeof p) => (v: string) => setP((x) => ({ ...x, [k]: v }));
  const text = (label: string, v: string, set: (v: string) => void, ph: string, o: { type?: string; req?: boolean; flush?: boolean } = {}) => (
    <label className={`${o.flush ? "" : "mt-3 "}block text-sm text-muted`}>{label}{o.req && <Req />}
      <input className="fld" type={o.type ?? "text"} value={v} onChange={(e) => set(e.target.value)} placeholder={ph} required={o.req} aria-label={label} />
    </label>
  );
  const stateSelect = (v: string, set: (v: string) => void, o: { req?: boolean; flush?: boolean } = { req: true }) => (
    <label className={`${o.flush ? "" : "mt-3 "}block text-sm text-muted`}>State{o.req && <Req />}
      <select className="fld" value={v} onChange={(e) => set(e.target.value)} aria-label="State" required={o.req}>
        <option value="">Choose your state</option>
        {NG_STATES.map((x) => <option key={x}>{x}</option>)}
      </select>
    </label>
  );
  const summary = [area, city, st && st !== city ? st : "", country !== "Nigeria" ? country : ""].filter(Boolean).join(", ") || country;
  return (
    <div>
      <h3 className="font-display text-lg font-extrabold">Delivery address</h3>
      <p className="mt-1 text-sm text-muted">Where your orders are delivered. It fills in your details at checkout.</p>
      <label className="mt-3 block text-sm text-muted">Country
        <select className="fld" value={country} onChange={(e) => setCountry(e.target.value)}>{["Nigeria", "Ghana", "Kenya", "United Kingdom", "United States"].map((c) => <option key={c}>{c}</option>)}</select>
      </label>
      <Field label="Recipient’s full name" placeholder="Full name" required />
      <Field label="Phone number" type="tel" placeholder="+234 800 000 0000" required />
      {ng ? stateSelect(st, setSt) : text("State / Province / Region", st, setSt, "State", { req: true })}
      {text("City", city, setCity, "City", { req: true })}
      {text("Area", area, setArea, "e.g. Allen")}
      {text("Street address", street, setStreet, "House number and street", { req: true })}
      <label className="mt-3 block text-sm text-muted">Additional address instructions <span className="text-xs">(optional)</span>
        <textarea className="fld" rows={2} maxLength={200} placeholder="Landmark, gate colour, who to ask for" />
      </label>
      <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-line p-3 text-sm">
        <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-[#275EED]" checked={same} onChange={(e) => setSame(e.target.checked)} />
        <span><b className="block">Also use this as my pickup address</b><span className="text-muted">Tags this address as your pickup address too. Untick it to set a different pickup address.</span></span>
      </label>
      <PendingButton className="mt-4">Save delivery address</PendingButton>
      <div className="my-6 border-t border-line" />
      <h3 className="font-display text-lg font-extrabold">Pickup address</h3>
      <div className="mt-3">
        {same ? (
          <div className="space-y-3">
            <p className="rounded-xl bg-tint p-3 text-sm">This is the same as your delivery address. To use a different pickup address, untick “Also use this as my pickup address” under Delivery address and save.</p>
            <p className="rounded-xl border border-line p-3 text-sm"><b className="block">{summary}</b>{street}</p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="rounded-xl bg-tint p-3 text-sm">{!seller ? "This is where your parts are collected from when you sell as an individual. It pre-fills the location on your listings." : "You do not set delivery prices, zones or timelines. GIG Logistics collects each order from this address and prices delivery from it. Keep it accurate."}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="text-sm"><span className="text-xs text-muted">Country</span><b className="mt-1 block rounded-xl bg-tint p-3">Nigeria</b></div>
              {stateSelect(p.st, setPk("st"), { flush: true })}
              {text("City", p.city, setPk("city"), "City", { flush: true })}
              {text("Area", p.area, setPk("area"), "Area", { flush: true })}
            </div>
            {text("Street address", p.street, setPk("street"), "Street address", { flush: true })}
            <p className="text-xs text-muted">Changes apply to new orders. Existing shipments keep the address they were booked with.</p>
          </div>
        )}
      </div>
    </div>
  );
}

/** Settings: section menu on the left, the selected section on the right (one at a time on small screens). */
export function SettingsPage({ role, rest }: { role: DashRole; rest: string[] }) {
  const secs = sections(role);
  const cur = secs.find((x) => x.k === rest[0]) ?? null;
  const on = cur ?? secs[0]!;
  const [t, d, body] = Body({ role, k: on.k });
  const base = dashHref(role, "settings");
  return (
    <>
      <DashTitle sub="Manage your account and platform preferences.">Settings</DashTitle>
      <div className="grid items-start gap-5 lg:grid-cols-[340px_minmax(0,1fr)]">
        <nav aria-label="Sections" className={cur ? "hidden lg:block" : ""}>
          <div className="pn !p-2">
            <ul className="space-y-0.5">
              {secs.map((x) => (
                <li key={x.k}>
                  <Link href={`${base}/${x.k}`} aria-current={on.k === x.k ? "page" : undefined} className={`flex items-center gap-3 rounded-xl p-3 transition hover:bg-tint ${on.k === x.k ? (cur ? "bg-tint" : "lg:bg-tint") : ""}`}>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-brand"><Icon name={x.ic} size={20} /></span>
                    <span className="min-w-0 flex-1"><b className="block text-sm">{x.t}</b><span className="block truncate text-xs text-muted">{x.sm}</span></span>
                    <span className="text-muted"><Icon name="chevron-right" size={18} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <section className={cur ? "" : "hidden lg:block"} aria-label={t}>
          <Link href={base} className="mb-3 inline-flex items-center gap-1 text-sm font-bold text-brand lg:hidden"><Icon name="chevron-left" size={18} />Back</Link>
          <div className="pn">
            <h2 className="font-display text-xl font-extrabold">{t}</h2>
            {d ? <p className="mb-4 mt-1 text-sm text-muted">{d}</p> : <div className="mb-4" />}
            {body}
          </div>
        </section>
      </div>
    </>
  );
}
