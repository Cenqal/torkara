"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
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
    ...(seller ? [] : [s("profile", "Public profile", "users", "Character, banner and link"), s("nin", "Identity (NIN)", "badge-check", "Enter your NIN to verify your identity")]),
    s("prefs", "Preferences", "globe", "Language, country and currency"),
    ...(seller ? [s("business", "Verification", "badge-check", "Business verification status")] : []),
    s("privacy", "Your data and account", "shield", "Download or close"),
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
    case "profile":
      return ["Public profile", "", (
        <div key="p">
          <label className="mt-4 block text-sm text-muted">Username
            <span className="mt-1 flex items-center rounded-xl border-2 border-line bg-panel"><span className="pl-3 font-bold text-muted">@</span><input className="min-w-0 flex-1 bg-transparent p-3 text-[15px]" maxLength={30} autoComplete="off" spellCheck={false} placeholder="e.g. chidi.drives" /></span>
          </label>
          <AreaField label="Short bio" rows={2} placeholder="e.g. Corolla owner in Lagos. Looking for genuine parts." />
          <PendingButton className="mt-4">Save profile</PendingButton>
        </div>
      )];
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
        <div key="b" className="text-sm"><p>Verification: <b>Not submitted</b></p><p className="mt-1">Store: <b>Not active</b></p><p className="mt-3 text-muted">Your status appears here once your documents are reviewed.</p><Link href="/seller/requirements" className="mt-3 inline-block font-extrabold text-brand">Documents needed in your country</Link></div>
      )];
    case "privacy":
      return ["Your data and account", "Get a copy of your data or ask us to close your account.", (
        <div key="d">
          <PendingButton small>Download my data</PendingButton>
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
  const ng = country === "Nigeria";
  return (
    <div>
      <h3 className="font-display text-lg font-extrabold">Delivery address</h3>
      <p className="mt-1 text-sm text-muted">Where your orders are delivered. It fills in your details at checkout.</p>
      <label className="mt-3 block text-sm text-muted">Country<select className="fld" value={country} onChange={(e) => setCountry(e.target.value)}>{["Nigeria", "Ghana", "Kenya", "United Kingdom", "United States"].map((c) => <option key={c}>{c}</option>)}</select></label>
      <Field label="Recipient’s full name" placeholder="Full name" />
      <Field label="Phone number" type="tel" placeholder="+234 800 000 0000" />
      {ng ? <SelectField label="State" options={["Choose your state", ...NG_STATES]} /> : <Field label="State / Province / Region" placeholder="State" />}
      <Field label="City" placeholder="City" />
      <Field label="Area" placeholder="e.g. Allen" />
      <Field label="Street address" placeholder="House number and street" />
      <AreaField label="Additional address instructions (optional)" rows={2} placeholder="Landmark, gate colour, who to ask for" />
      {seller && (
        <>
          <h3 className="mt-6 font-display text-lg font-extrabold">Pickup address</h3>
          <p className="mt-1 text-sm text-muted">Where GIG Logistics collects your orders.</p>
          <Field label="Pickup state" placeholder="State" />
          <Field label="Pickup city" placeholder="City" />
          <Field label="Pickup street address" placeholder="House number and street" />
        </>
      )}
      <PendingButton className="mt-4">Save address</PendingButton>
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
