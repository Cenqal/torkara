"use client";
import { PasswordInput } from "@/components/ui/PasswordField";
import { PhoneField } from "@/components/ui/PhoneField";
import { Req } from "@/components/ui/Req";
import Link from "next/link";
import { useState } from "react";
import { AuthFrame } from "./AuthFrame";
import { AvailabilityNote, Progress, Section } from "./formkit";
import { useAvailability } from "@/lib/availability";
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
  ["gender", "What is the owner’s gender?", "Asked once for the owner’s account. You can change it later in Settings."],
  ["contact", "How can buyers reach you?", "Shown on your profile after verification."],
  ["password", "Create your password", "You will sign in to Seller Center with your business email address and this password."],
  ["cats", "Which parts do you sell?", "Pick the vehicle systems your parts belong to. You can change this later."],
  ["ship", "Which countries do you ship to?", "Pick where you can deliver. You can change this later."],
  ["docs", "Upload your verification documents", "These are the documents for your business country. Files are checked by our verification team."],
  ["review", "Review and submit", "Check your answers before verification."],
] as const;
/** The twelve questions are asked in four short groups; every question and its rules are unchanged. */
const GROUPS = [
  { title: "Your business", sub: "Tell us who you are and where you trade.", parts: ["type", "business", "storeuser", "country"] },
  { title: "Owner and sign-in", sub: "Who owns the business, and how you will sign in to Seller Center.", parts: ["owner", "gender", "contact", "password"] },
  { title: "What you sell", sub: "Help buyers find your store. You can change both later.", parts: ["cats", "ship"] },
  { title: "Verify and submit", sub: "Upload your documents and check your answers before verification.", parts: ["docs", "review"] },
] as const;
const OWN: readonly [string, string, boolean][] = [
  ["id_front", "Photo of the ID (front)", false], ["id_back", "Photo of the ID (back, if it has one)", true], ["selfie", "Selfie for the identity check", false], ["addr", "Proof of address (utility bill or bank statement, not older than 3 months)", false],
];
/** 3 to 30 characters: lower-case letters, numbers, dots and underscores. Availability is checked by the server. */
const USERNAME = /^[a-z0-9._]{3,30}$/;
const clean = (v: string) => v.toLowerCase().replace(/[^a-z0-9._]/g, "").slice(0, 30);
const DIST = "Import or wholesale licence, or authorised-dealer or supplier agreements";
const CURRENCIES = Array.from(new Map(COUNTRIES.map((c) => [c[1], c[2]])).entries()).sort((a, b) => a[0].localeCompare(b[0]));

interface Form { type: string; business: string; country: string; currency: string; structure: "company" | "sole"; idType: string; storeUser: string; ownerFirst: string; ownerLast: string; ownerGender: string; phone: string; email: string; pw: string; pw2: string; cats: string[]; ship: string; shipTo: string[]; agree: boolean }
const INIT: Form = { type: "", business: "", country: "", currency: "", structure: "company", idType: "", storeUser: "", ownerFirst: "", ownerLast: "", ownerGender: "", phone: "", email: "", pw: "", pw2: "", cats: [], ship: "", shipTo: [], agree: false };

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return <button type="button" aria-pressed={on} onClick={onClick} className={`rounded-full border-2 px-3 py-1.5 text-sm font-bold ${on ? "border-brand bg-tint" : "border-line"}`}>{children}</button>;
}

/** Seller registration questionnaire. Answers stay on this page only; submitting and uploading need the seller-verification service. */
export function SellerRegister() {
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState<Record<string, boolean>>({});
  const see = (k: string) => () => setSeen((p) => ({ ...p, [k]: true }));
  const [f, setF] = useState<Form>(INIT);
  const [filter, setFilter] = useState("");
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));
  const toggle = (k: "cats" | "shipTo", v: string) => setF((p) => ({ ...p, [k]: p[k].includes(v) ? p[k].filter((x) => x !== v) : [...p[k], v] }));
  const suState = useAvailability("store-username", f.storeUser, USERNAME.test(f.storeUser));
  const bnState = useAvailability("business-name", f.business.trim(), f.business.trim().length >= 1 && f.business.trim().length <= 30);
  const group = GROUPS[i]!;
  const kyb = KYB_REQUIREMENTS.find((k) => k[0] === f.country);
  const dist = f.type === "Distributor";
  const bizDocs = kyb ? kyb[2].filter((d) => (f.structure === "sole" ? d[2] !== 1 : d[2] !== 2)).map((d) => ({ id: d[0], label: d[1], opt: !!d[3] })) : [];
  if (kyb && dist) bizDocs.push({ id: "dist", label: DIST, opt: false });
  const ok: Record<string, boolean> = ({
    type: !!f.type,
    business: f.business.trim().length >= 1 && f.business.trim().length <= 30 && bnState !== "taken",
    country: !!f.country && !!f.currency,
    storeuser: USERNAME.test(f.storeUser) && suState !== "taken",
    owner: f.ownerFirst.trim().length > 0 && f.ownerLast.trim().length > 0,
    gender: !!f.ownerGender,
    contact: !!f.phone && /\S+@\S+\.\S+/.test(f.email),
    password: f.pw.length >= 8 && f.pw === f.pw2,
    ship: !!f.ship,
    review: f.agree,
  } as Record<string, boolean>);
  const groupOk = group.parts.every((k) => ok[k] ?? true);
  const last = i === GROUPS.length - 1;
  const info = (k: string) => STEPS.find((x) => x[0] === k)!;
  const go = (n: number) => { setI(n); window.scrollTo({ top: 0 }); document.querySelector("main")?.parentElement?.scrollTo({ top: 0 }); };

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
        <AvailabilityNote state={bnState} label={`“${f.business.trim()}”`} />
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
          <span className="mt-1 flex items-center rounded-xl border-2 border-line bg-panel focus-within:border-brand"><span className="pl-3 font-bold text-muted">@</span><input className="min-w-0 flex-1 bg-transparent p-3 !outline-none focus:!outline-none" value={f.storeUser} maxLength={30} spellCheck={false} autoComplete="off" onBlur={see("storeUser")} onChange={(e) => set("storeUser", clean(e.target.value))} /></span>
        </label>
        {seen.storeUser && !USERNAME.test(f.storeUser) ? <p className="ferr" role="alert">Use 3 to 30 letters, numbers, dots or underscores.</p> : <p className="mt-1 text-xs text-muted">3 to 30 characters. Your store link uses this name. Choose carefully: it cannot be changed later.</p>}
        <AvailabilityNote state={suState} label={`@${f.storeUser}`} />
      </>
    ),
    owner: (
      <>
        <div className="grid gap-x-4 sm:grid-cols-2">
          <label className="mt-3 block text-sm text-muted">Owner’s first name<Req /><input className="fld" autoComplete="given-name" value={f.ownerFirst} onChange={(e) => set("ownerFirst", e.target.value)} /></label>
          <label className="mt-3 block text-sm text-muted">Owner’s last name<Req /><input className="fld" autoComplete="family-name" value={f.ownerLast} onChange={(e) => set("ownerLast", e.target.value)} /></label>
        </div>
      </>
    ),
    gender: (
      <div role="radiogroup" aria-label="Owner’s gender" className="mt-4 flex flex-wrap gap-2">
        {["Male", "Female", "Prefer not to say"].map((g) => <button key={g} type="button" role="radio" aria-checked={f.ownerGender === g} onClick={() => set("ownerGender", g)} className={`rounded-full border-2 px-4 py-2 text-sm font-bold ${f.ownerGender === g ? "border-brand bg-tint" : "border-line"}`}>{g}</button>)}
      </div>
    ),
    contact: (
      <>
        <label className="mt-3 block text-sm text-muted">Business email<Req /><input className="fld" type="email" autoComplete="email" value={f.email} onBlur={see("email")} onChange={(e) => set("email", e.target.value)} />{seen.email && !/\S+@\S+\.\S+/.test(f.email) && <p className="ferr" role="alert">Enter a valid email address.</p>}</label>
        <div className="mt-3 text-sm text-muted"><label htmlFor="sph">Phone number<Req /></label><PhoneField key={f.country} id="sph" required defaultCountry={f.country || "Nigeria"} value={f.phone} onChange={(v) => set("phone", v)} /></div>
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
          {([["Type", f.type], ["Business", f.business], ["Country", f.country], ["Currency", f.currency], ["Store username", f.storeUser ? "@" + f.storeUser : ""], ["Owner", `${f.ownerFirst} ${f.ownerLast}`.trim()], ["Owner’s gender", f.ownerGender], ["Ships to", f.ship === "Selected countries" ? `${f.shipTo.length} countries` : f.ship]] as const).map(([x, y]) => (
            <p key={x} className="flex justify-between border-t border-line py-2 first:border-0"><span className="text-muted">{x}</span><b>{y || "Missing"}</b></p>
          ))}
        </div>
        <label className="mt-4 flex gap-2 text-sm"><input type="checkbox" checked={f.agree} onChange={(e) => set("agree", e.target.checked)} />I agree to the seller terms</label>
      </>
    ),
  };

  const Bar = <Progress n={i + 1} of={GROUPS.length} />;
  return (
    <AuthFrame wide deskHeading={false} eyebrow="SELLER CENTER" title={group.title} sub="Open your Tòrkárà store in a few short steps."
      asideTitle="Open your Tòrkárà store." asideText="Answer a few short questions and we will get your store ready for verification." pills={["Tòrkárà Shield", "Simple commission"]}
      back={{ href: "/seller", label: "Exit" }}
      footLink={<Link href="/seller/signin" className="ml-auto text-sm font-bold text-white underline">Already selling? Sign in</Link>}
      asideExtra={<div className="mt-8 max-w-sm"><p className="text-sm font-bold">Step {i + 1} of {GROUPS.length}</p><div className="mt-2">{Bar}</div></div>}
      headerExtra={<div className="mt-4">{Bar}</div>}>
      <ol className="mb-6 flex items-center gap-2" aria-label="Registration steps">
        {GROUPS.map((g, n) => (
          <li key={g.title} className={`flex items-center gap-2 ${n < GROUPS.length - 1 ? "flex-1" : ""}`}>
            <button type="button" disabled={n >= i} onClick={() => go(n)} aria-current={n === i ? "step" : undefined} aria-label={`Step ${n + 1}: ${g.title}`}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold ${n < i ? "bg-brand text-white" : n === i ? "border-2 border-brand bg-tint text-brand" : "border-2 border-line text-muted"}`}>
              {n < i ? <Icon name="Check" size={16} /> : n + 1}
            </button>
            <span className={`whitespace-nowrap text-sm font-bold ${n === i ? "hidden text-ink sm:inline" : "hidden"}`}>{g.title}</span>
            {n < GROUPS.length - 1 && <span className={`h-0.5 min-w-3 flex-1 rounded-full ${n < i ? "bg-brand" : "bg-line"}`} aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <p className="font-display text-xs font-bold tracking-widest text-spark">STEP {i + 1} OF {GROUPS.length}</p>
      <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">{group.title}</h2>
      <p className="mb-5 mt-2 text-muted">{group.sub}</p>
      {group.parts.map((k) => { const [, q, h] = info(k); return <Section key={k} title={q} hint={h}>{body[k]}</Section>; })}
      <div className="mt-8 flex items-center justify-between gap-3">
        {i > 0 ? <button type="button" className="btn bl" onClick={() => go(i - 1)}><Icon name="arrow-left" size={16} />Back</button> : <span />}
        {last ? (ok.review ? <PendingButton>Submit for verification</PendingButton> : <button type="button" className="btn bs" disabled>Submit for verification</button>) : <button type="button" className="btn bs" disabled={!groupOk} onClick={() => go(i + 1)}>Continue</button>}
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
