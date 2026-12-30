"use client";
import { PasswordInput } from "@/components/ui/PasswordField";
import { PhoneField } from "@/components/ui/PhoneField";
import { Req } from "@/components/ui/Req";
import Link from "next/link";
import { useState } from "react";
import { AuthFrame } from "./AuthFrame";
import { Icon } from "@/components/ui/Icon";
import { PendingButton, VerifiedTick } from "@/components/ui/primitives";
import { COUNTRIES, flagOf } from "@/lib/content/countries";
import { SYSTEMS } from "@/lib/content/categories";
import { KYB_REQUIREMENTS, KYB_REVIEWED } from "@/lib/content/kyb";

const STEPS = [
  ["type", "What type of seller are you?", "Merchants get the blue tick, distributors the gold tick."],
  ["business", "What is your business called?", "This is the name on your storefront."],
  ["storeuser", "Choose your store username", "Buyers find your store by this name. Use letters, numbers, dots or underscores."],
  ["country", "Where is your business based?", "We set your currency and language from this."],
  ["owner", "Who is the business owner?", "The person who owns or legally represents the business."],
  ["contact", "How can buyers reach you?", "Shown on your profile after verification."],
  ["password", "Create your password", "You will sign in to Seller Center with your business email address and this password."],
  ["cats", "Which parts do you sell?", "Pick the vehicle systems your parts belong to. You can change this later."],
  ["docs", "Upload your verification documents", "These are the documents for your business country. Files are checked by our verification team."],
  ["ship", "Which countries do you ship to?", "Pick where you can deliver. You can change this later."],
  ["review", "Review and submit", "Check your answers before verification."],
] as const;
const OWN: readonly [string, string, boolean][] = [
  ["id_front", "Photo of the ID (front)", false], ["id_back", "Photo of the ID (back, if it has one)", true], ["selfie", "Selfie for the identity check", false], ["addr", "Proof of address (utility bill or bank statement, not older than 3 months)", false],
];
/** 3 to 30 characters: lower-case letters, numbers, dots and underscores. Availability is checked by the server. */
const USERNAME = /^[a-z0-9._]{3,30}$/;
const clean = (v: string) => v.toLowerCase().replace(/[^a-z0-9._]/g, "").slice(0, 30);
const DIST = "Import or wholesale licence, or authorised-dealer or supplier agreements";
const CURRENCIES = Array.from(new Map(COUNTRIES.map((c) => [c[1], c[2]])).entries()).sort((a, b) => a[0].localeCompare(b[0]));

interface Form { type: string; business: string; country: string; currency: string; structure: "company" | "sole"; idType: string; storeUser: string; ownerFirst: string; ownerLast: string; ownerUser: string; phone: string; email: string; pw: string; pw2: string; cats: string[]; ship: string; shipTo: string[]; agree: boolean }
const INIT: Form = { type: "", business: "", country: "", currency: "", structure: "company", idType: "", storeUser: "", ownerFirst: "", ownerLast: "", ownerUser: "", phone: "", email: "", pw: "", pw2: "", cats: [], ship: "", shipTo: [], agree: false };

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return <button type="button" aria-pressed={on} onClick={onClick} className={`rounded-full border-2 px-3 py-1.5 text-sm font-bold ${on ? "border-brand bg-tint" : "border-line"}`}>{children}</button>;
}

/** Seller registration questionnaire. Answers stay on this page only; submitting and uploading need the seller-verification service. */
export function SellerRegister() {
  const [i, setI] = useState(0);
  const [f, setF] = useState<Form>(INIT);
  const [filter, setFilter] = useState("");
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));
  const toggle = (k: "cats" | "shipTo", v: string) => setF((p) => ({ ...p, [k]: p[k].includes(v) ? p[k].filter((x) => x !== v) : [...p[k], v] }));
  const [key, q, h] = STEPS[i]!;
  const kyb = KYB_REQUIREMENTS.find((k) => k[0] === f.country);
  const dist = f.type === "Distributor";
  const bizDocs = kyb ? kyb[2].filter((d) => (f.structure === "sole" ? d[2] !== 1 : d[2] !== 2)).map((d) => ({ id: d[0], label: d[1], opt: !!d[3] })) : [];
  if (kyb && dist) bizDocs.push({ id: "dist", label: DIST, opt: false });
  const ok = ({
    type: !!f.type,
    business: f.business.trim().length >= 1 && f.business.trim().length <= 30,
    country: !!f.country && !!f.currency,
    storeuser: USERNAME.test(f.storeUser),
    owner: f.ownerFirst.trim().length > 0 && f.ownerLast.trim().length > 0 && USERNAME.test(f.ownerUser),
    contact: !!f.phone && /\S+@\S+\.\S+/.test(f.email),
    password: f.pw.length >= 8 && f.pw === f.pw2,
    ship: !!f.ship,
    review: f.agree,
  } as Record<string, boolean>)[key] ?? true;
  const last = i === STEPS.length - 1;

  const panel = (
    <div className="mt-2 rounded-2xl border border-brand/30 bg-tint p-4 text-sm" aria-live="polite">
      {kyb && (
        <>
          <p className="font-display font-bold">Verification in {f.country}</p>
          <p className="mt-1 text-muted">Registry: {kyb[1]}</p>
          <p className="mt-3 font-bold">Business documents (KYB)</p>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">{bizDocs.map((d) => <li key={d.id}>{d.label}{d.opt ? " (if you have one)" : ""}</li>)}</ul>
          <p className="mt-3 font-bold">Owner identity (KYC)</p>
          <ul className="mt-1 list-disc space-y-0.5 pl-5"><li>One of: {kyb[3].join("; ")}</li><li>A selfie for the identity check and proof of address</li>{kyb[4].map((e) => <li key={e}>{e}</li>)}</ul>
          <p className="mt-3 text-xs text-muted">Reviewed {KYB_REVIEWED}. Rules can change, and we may ask for more. <Link href="/seller/requirements" className="font-extrabold text-brand">See every country</Link></p>
        </>
      )}
    </div>
  );

  const body: Record<string, React.ReactNode> = {
    type: (
      <>
        <p className="mb-3 text-sm font-bold">Choose one<Req /></p>
        {(["Merchant", "Distributor"] as const).map((t) => (
          <button key={t} type="button" aria-pressed={f.type === t} onClick={() => set("type", t)} className={`pn mb-3 flex w-full items-center gap-4 text-left ${f.type === t ? "!border-[3px] !border-brand" : ""}`}>
            <VerifiedTick kind={t === "Merchant" ? "merchant" : "distributor"} size={28} />
            <span><b>{t}</b><span className="block text-sm text-muted">{t === "Merchant" ? "Shops, workshops and parts retailers" : "Wholesale suppliers selling in bulk"}</span></span>
          </button>
        ))}
      </>
    ),
    business: (
      <>
        <label className="mt-3 block text-sm text-muted">Business name<Req /><input className="fld" maxLength={30} value={f.business} onChange={(e) => set("business", e.target.value)} /></label>
        <p className="mt-1 text-xs text-muted">Up to 30 characters. Buyers see your full name on your store page, so keep it short and clear.</p>
      </>
    ),
    country: (
      <>
        <div className="grid gap-x-4 sm:grid-cols-2">
          <label className="mt-3 block text-sm text-muted">Country<Req />
            <select className="fld" value={f.country} onChange={(e) => { const c = COUNTRIES.find((x) => x[0] === e.target.value); setF((p) => ({ ...p, country: e.target.value, currency: c ? c[1] : "", idType: "" })); }}>
              <option value="">Select country</option>{COUNTRIES.map((c) => <option key={c[0]} value={c[0]}>{flagOf(c[4])} {c[0]}</option>)}
            </select>
          </label>
          <label className="mt-3 block text-sm text-muted">Currency<Req />
            <select className="fld" value={f.currency} onChange={(e) => set("currency", e.target.value)}>
              <option value="">{f.country ? "Select currency" : "Set from country"}</option>{CURRENCIES.map(([c, n]) => <option key={c} value={c}>{c} · {n}</option>)}
            </select>
          </label>
        </div>
        {f.currency && <p className="mt-3 text-sm">Your store sells and is paid in <b>{f.currency} · {CURRENCIES.find((c) => c[0] === f.currency)?.[1]}</b>. Dialling code <b>{COUNTRIES.find((c) => c[0] === f.country)?.[3]}</b>.</p>}
        {kyb && panel}
      </>
    ),
    storeuser: (
      <>
        <label className="mt-3 block text-sm text-muted">Store username<Req />
          <span className="mt-1 flex items-center rounded-xl border-2 border-line bg-panel focus-within:border-brand"><span className="pl-3 font-bold text-muted">@</span><input className="min-w-0 flex-1 bg-transparent p-3 !outline-none focus:!outline-none" value={f.storeUser} maxLength={30} spellCheck={false} autoComplete="off" onChange={(e) => set("storeUser", clean(e.target.value))} /></span>
        </label>
        <p className="mt-1 text-xs text-muted">3 to 30 characters. Your store link uses this name.</p>
      </>
    ),
    owner: (
      <>
        <div className="grid gap-x-4 sm:grid-cols-2">
          <label className="mt-3 block text-sm text-muted">Owner’s first name<Req /><input className="fld" autoComplete="given-name" value={f.ownerFirst} onChange={(e) => set("ownerFirst", e.target.value)} /></label>
          <label className="mt-3 block text-sm text-muted">Owner’s last name<Req /><input className="fld" autoComplete="family-name" value={f.ownerLast} onChange={(e) => set("ownerLast", e.target.value)} /></label>
        </div>
        <label className="mt-3 block text-sm text-muted">Owner’s username<Req />
          <span className="mt-1 flex items-center rounded-xl border-2 border-line bg-panel focus-within:border-brand"><span className="pl-3 font-bold text-muted">@</span><input className="min-w-0 flex-1 bg-transparent p-3 !outline-none focus:!outline-none" value={f.ownerUser} maxLength={30} spellCheck={false} autoComplete="username" onChange={(e) => set("ownerUser", clean(e.target.value))} /></span>
        </label>
        <p className="mt-1 text-xs text-muted">Your personal username, separate from your store username.</p>
      </>
    ),
    contact: (
      <>
        <div className="mt-3 text-sm text-muted"><label htmlFor="sph">Phone number<Req /></label><PhoneField key={f.country} id="sph" required defaultCountry={f.country || "Nigeria"} value={f.phone} onChange={(v) => set("phone", v)} /></div>
        <label className="mt-3 block text-sm text-muted">Business email<Req /><input className="fld" type="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></label>
      </>
    ),
    password: (
      <>
        <label className="mt-3 block text-sm text-muted">Password<Req /><PasswordInput auto="new-password" placeholder="At least 8 characters" value={f.pw} onChange={(v) => set("pw", v)} /></label>
        <label className="mt-3 block text-sm text-muted">Confirm password<Req /><PasswordInput auto="new-password" placeholder="Type it again" value={f.pw2} onChange={(v) => set("pw2", v)} /></label>
        {f.pw.length > 0 && f.pw.length < 8 ? <p className="ferr" role="alert">Your password must be at least 8 characters.</p> : f.pw2 && f.pw !== f.pw2 ? <p className="ferr" role="alert">The passwords do not match.</p> : null}
      </>
    ),
    cats: (
      <>
        <p className="mb-3 text-sm text-muted">Optional. You can skip this step.</p>
        <div className="flex flex-wrap gap-2">{SYSTEMS.map((c) => <Chip key={c} on={f.cats.includes(c)} onClick={() => toggle("cats", c)}>{c}</Chip>)}</div>
      </>
    ),
    docs: !kyb ? <p className="rounded-xl bg-[#FFF7DC] p-3 text-sm text-[#0B1B4D]">Choose your business country first (go back).</p> : (
      <>
        <fieldset className="mb-4">
          <legend className="text-sm font-bold">How is your business registered in {f.country}?</legend>
          <div className="hrow mt-2 flex gap-2">{([["company", "Registered company"], ["sole", "Business name or sole trader"]] as const).map(([k, l]) => <button key={k} type="button" aria-pressed={f.structure === k} onClick={() => set("structure", k)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold ${f.structure === k ? "bg-brand text-white" : "border border-line bg-panel"}`}>{l}</button>)}</div>
        </fieldset>
        <p className="mb-2 mt-4 text-sm font-bold">Business documents (KYB)</p>
        {bizDocs.map((d) => <Slot key={d.id} label={d.label} opt={d.opt} />)}
        <p className="mb-2 mt-5 text-sm font-bold">Owner identity (KYC)</p>
        <label className="block text-sm text-muted">ID type<Req /><select className="fld" value={f.idType} onChange={(e) => set("idType", e.target.value)}><option value="">Select ID type</option>{kyb[3].map((t) => <option key={t}>{t}</option>)}</select></label>
        <div className="mt-2">{OWN.map((d) => <Slot key={d[0]} label={d[1]} opt={d[2]} />)}</div>
        {kyb[4].length > 0 && <p className="mt-3 text-xs text-muted">Also have ready: {kyb[4].join("; ")}.</p>}
      </>
    ),
    ship: (
      <>
        <p className="mb-3 text-sm font-bold">Choose one<Req /></p>
        <div className="flex flex-wrap gap-2">{["My country only", "Selected countries", "All supported countries"].map((s) => <Chip key={s} on={f.ship === s} onClick={() => set("ship", s)}>{s}</Chip>)}</div>
        {f.ship === "Selected countries" && (
          <div className="mt-4">
            <input className="fld" aria-label="Search countries" placeholder="Search countries" value={filter} onChange={(e) => setFilter(e.target.value)} />
            <p className="mt-2 text-sm text-muted">{f.shipTo.length} selected</p>
            <ul className="mt-2 max-h-56 overflow-y-auto rounded-xl border border-line bg-panel p-2" aria-label="Countries">
              {COUNTRIES.filter((c) => c[0].toLowerCase().includes(filter.toLowerCase())).map((c) => (
                <li key={c[0]}><label className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm"><input type="checkbox" checked={f.shipTo.includes(c[0])} onChange={() => toggle("shipTo", c[0])} />{c[0]}</label></li>
              ))}
            </ul>
          </div>
        )}
      </>
    ),
    review: (
      <>
        <div className="pn">
          {([["Type", f.type], ["Business", f.business], ["Country", f.country], ["Currency", f.currency], ["Store username", f.storeUser ? "@" + f.storeUser : ""], ["Owner", `${f.ownerFirst} ${f.ownerLast}`.trim()], ["Ships to", f.ship === "Selected countries" ? `${f.shipTo.length} countries` : f.ship]] as const).map(([x, y]) => (
            <p key={x} className="flex justify-between border-t border-line py-2 first:border-0"><span className="text-muted">{x}</span><b>{y || "Missing"}</b></p>
          ))}
        </div>
        <label className="mt-4 flex gap-2 text-sm"><input type="checkbox" checked={f.agree} onChange={(e) => set("agree", e.target.checked)} />I agree to the seller terms<Req /></label>
      </>
    ),
  };

  return (
    <AuthFrame wide deskHeading={false} eyebrow="SELLER CENTER" title={`Question ${i + 1} of ${STEPS.length}`} sub="Open your Tòrkárà store in a few short steps."
      asideTitle="Open your Tòrkárà store." asideText="Answer a few short questions and we will get your store ready for verification." pills={["Tòrkárà Shield", "Simple commission"]}
      back={{ href: "/seller", label: "Exit" }}
      footLink={<Link href="/seller/login" className="ml-auto text-sm font-bold text-white underline">Already selling? Sign in</Link>}
      asideExtra={<div className="mt-8 max-w-sm"><p className="text-sm font-bold">Question {i + 1} of {STEPS.length}</p><div className="mt-2 h-2 overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,.2)" }}><div className="h-full rounded-full bg-spark" style={{ width: `${((i + 1) / STEPS.length) * 100}%` }} /></div></div>}
      headerExtra={<div className="mt-4 h-2 overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,.2)" }}><div className="h-full rounded-full bg-spark" style={{ width: `${((i + 1) / STEPS.length) * 100}%` }} /></div>}>
      <h2 className="font-display text-2xl font-extrabold sm:text-3xl">{q}</h2>
      <p className="mb-5 mt-2 text-muted">{h}</p>
      {body[key]}
      <div className="mt-6 flex justify-between gap-3">
        {i > 0 ? <button type="button" className="btn bl" onClick={() => setI(i - 1)}><Icon name="arrow-left" size={16} />Back</button> : <span />}
        {last ? <PendingButton>Submit for verification</PendingButton> : <button type="button" className="btn bs" disabled={!ok} onClick={() => setI(i + 1)}>Continue</button>}
      </div>
    </AuthFrame>
  );
}

function Slot({ label, opt }: { label: string; opt?: boolean }) {
  return (
    <div className="pn mb-2 block text-sm" style={{ borderStyle: "dashed" }} aria-disabled="true">
      <span className="font-bold">{label}</span> <span className="text-muted">{opt ? "(optional)" : <>required</>}</span>
      <input type="file" disabled className="mt-2 block max-w-full text-xs opacity-60" aria-label={label} />
    </div>
  );
}
