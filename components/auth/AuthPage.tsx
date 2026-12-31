"use client";
import { Req } from "@/components/ui/Req";
import Link from "next/link";
import { useState } from "react";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { PasswordInput } from "@/components/ui/PasswordField";
import { PendingButton } from "@/components/ui/primitives";
import { PhoneField } from "@/components/ui/PhoneField";
import { AtInput, ChoicePills, Fld, PasswordRules, Progress, Section } from "@/components/auth/formkit";

function Google({ divider = "or use email" }: { divider?: string }) {
  return (
    <>
      <button type="button" disabled aria-disabled="true" className="btn bl w-full !border-line !text-ink">
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
        Continue with Google
      </button>
      <div className="my-4 flex items-center gap-3 text-xs font-bold text-muted"><span className="h-px flex-1 bg-line" />{divider}<span className="h-px flex-1 bg-line" /></div>
    </>
  );
}

const AUTH_ASIDE = { asideTitle: "Parts from verified sellers, across Africa.", asideText: "Tell us where you are and we set your currency, language and delivery options.", pills: ["Tòrkárà Shield", "Across Africa"] };
const EMAIL = /\S+@\S+\.\S+/;
const USERNAME = /^[a-z0-9._]{3,30}$/;
const GENDERS = ["Male", "Female", "Prefer not to say"] as const;

function Tabs({ signup }: { signup: boolean }) {
  return (
    <div className="mb-4 grid grid-cols-2 gap-2">
      <Link href="/signup" className={`btn ${signup ? "bb" : "bl"}`}>Sign up</Link>
      <Link href="/login" className={`btn ${!signup ? "bb" : "bl"}`}>Sign in</Link>
    </div>
  );
}

/**
 * Sign-up on one page, in three short groups. Fields are checked as people leave them; the button stays off until
 * everything required is valid. Creating the account, Google sign-up and checking that a username is free all need
 * the authentication service.
 */
function Signup() {
  const [f, setF] = useState({ first: "", last: "", email: "", gender: "", adult: false, username: "", phone: "", pw: "", pw2: "" });
  const [seen, setSeen] = useState<Record<string, boolean>>({});
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }));
  const see = (k: string) => () => setSeen((p) => ({ ...p, [k]: true }));
  const bad: Record<string, string> = {
    first: f.first.trim() ? "" : "Enter your first name.",
    last: f.last.trim() ? "" : "Enter your last name.",
    email: EMAIL.test(f.email) ? "" : "Enter a valid email address.",
    username: USERNAME.test(f.username) ? "" : "Use 3 to 30 letters, numbers, dots or underscores.",
    gender: f.gender ? "" : "Choose one option.",
    pw: f.pw.length >= 8 ? "" : "Your password must be at least 8 characters.",
    pw2: f.pw2 && f.pw === f.pw2 ? "" : "The passwords do not match.",
  };
  const err = (k: string) => (seen[k] ? bad[k] : "");
  const keys = Object.keys(bad);
  const done = keys.filter((k) => !bad[k]).length + (f.adult ? 1 : 0);
  const total = keys.length + 1;
  const ok = done === total;
  return (
    <AuthFrame deskHeading={false} eyebrow="JOIN TÒRKÁRÀ" title="Create your account" sub="It takes about a minute."
      {...AUTH_ASIDE}
      asideExtra={<div className="mt-8 max-w-sm"><p className="text-sm font-bold">{done} of {total} done</p><div className="mt-2"><Progress n={done} of={total} /></div></div>}
      headerExtra={<div className="mt-4"><Progress n={done} of={total} /></div>}
      back={{ href: "/", label: "Back to store" }}>
      <form noValidate onSubmit={(e) => e.preventDefault()}>
        <Tabs signup />
        <Google divider="Or use email" />
        <Section title="About you">
          <div className="grid gap-x-4 sm:grid-cols-2">
            <Fld label="First name" req error={err("first")}><input className="fld" autoComplete="given-name" placeholder="First name" value={f.first} onBlur={see("first")} onChange={(e) => set("first", e.target.value)} /></Fld>
            <Fld label="Last name" req error={err("last")}><input className="fld" autoComplete="family-name" placeholder="Last name" value={f.last} onBlur={see("last")} onChange={(e) => set("last", e.target.value)} /></Fld>
          </div>
          <Fld label="Username" req error={err("username")} hint="Other people on Tòrkárà see this name. You can change it later."><AtInput value={f.username} auto="username" placeholder="e.g. chidi.drives" invalid={!!err("username")} onBlur={see("username")} onChange={(v) => set("username", v.toLowerCase().replace(/[^a-z0-9._]/g, "").slice(0, 30))} /></Fld>
          <div className="mt-3 text-sm text-muted">Gender<Req /><ChoicePills label="Gender" options={GENDERS} value={f.gender} onChange={(v) => { set("gender", v); see("gender")(); }} /></div>
        </Section>
        <Section title="Contact">
          <Fld label="Email address" req error={err("email")} hint="We send your account messages here."><input className="fld" type="email" autoComplete="email" placeholder="you@example.com" value={f.email} onBlur={see("email")} onChange={(e) => set("email", e.target.value)} /></Fld>
          <div className="mt-3 text-sm text-muted"><label htmlFor="aph">Phone number <span className="text-xs">(optional)</span></label><PhoneField id="aph" value={f.phone} onChange={(v) => set("phone", v)} /></div>
        </Section>
        <Section title="Password">
          <div className="grid gap-x-4 sm:grid-cols-2">
            <Fld label="Password" req error={err("pw")}><PasswordInput auto="new-password" placeholder="At least 8 characters" value={f.pw} onChange={(v) => set("pw", v)} /></Fld>
            <Fld label="Confirm password" req error={err("pw2")}><PasswordInput auto="new-password" placeholder="Type it again" value={f.pw2} onChange={(v) => { set("pw2", v); see("pw2")(); }} /></Fld>
          </div>
          <PasswordRules pw={f.pw} pw2={f.pw2} />
        </Section>
        <label className={`mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-3.5 text-sm font-semibold ${f.adult ? "border-brand bg-tint" : "border-line bg-panel"}`}>
          <input type="checkbox" checked={f.adult} onChange={(e) => set("adult", e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" style={{ accentColor: "#275EED" }} />
          <span>I confirm that I am at least 18 years old.</span>
        </label>
        <div className="mt-5">{ok ? <PendingButton className="w-full">Create account</PendingButton> : <button type="button" className="btn bs w-full" disabled>Create account</button>}</div>
        {!ok && <p className="mt-2 text-center text-xs text-muted">Complete the required fields to create your account.</p>}
        <p className="mt-4 text-center text-sm text-muted">Want to sell parts? <Link href="/seller" className="font-extrabold text-brand">Open Seller Center</Link></p>
      </form>
    </AuthFrame>
  );
}

/** Sign-in on one screen: email and password together, so password managers and keyboards work as people expect. Signing in and Google sign-in need the authentication service. */
function Signin() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [seen, setSeen] = useState(false);
  const ok = EMAIL.test(email) && pw.length > 0;
  return (
    <AuthFrame deskHeading={false} eyebrow="WELCOME BACK" title="Sign in to Tòrkárà" sub="Sign in to follow your orders, use your wallet and find the right part."
      {...AUTH_ASIDE} back={{ href: "/", label: "Back to store" }}>
      <form noValidate onSubmit={(e) => e.preventDefault()}>
        <Tabs signup={false} />
        <Google />
        <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Welcome back</h2>
        <p className="mb-2 mt-2 text-muted">Sign in to follow your orders, use your wallet and find the right part.</p>
        <Fld label="Email address" req error={seen && !EMAIL.test(email) ? "Enter a valid email address." : ""}><input className="fld" type="email" autoComplete="username" placeholder="you@example.com" value={email} onBlur={() => setSeen(true)} onChange={(e) => setEmail(e.target.value)} /></Fld>
        <Fld label="Password" req><PasswordInput auto="current-password" value={pw} onChange={setPw} /></Fld>
        <p className="mt-2 text-right text-sm"><Link href="/reset" className="font-extrabold text-brand">Reset password</Link></p>
        <div className="mt-4">{ok ? <PendingButton className="w-full">Sign in</PendingButton> : <button type="button" className="btn bs w-full" disabled>Sign in</button>}</div>
        <p className="mt-4 text-center text-sm text-muted">Want to sell parts? <Link href="/seller" className="font-extrabold text-brand">Open Seller Center</Link></p>
      </form>
    </AuthFrame>
  );
}

/** Sign-in / sign-up screen. Answers stay on the page; submitting needs the authentication service. */
export function AuthPage({ mode }: { mode: "login" | "signup" }) {
  return mode === "signup" ? <Signup /> : <Signin />;
}
