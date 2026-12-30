"use client";
import { Req } from "@/components/ui/Req";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { PasswordInput } from "@/components/ui/PasswordField";
import { PendingButton } from "@/components/ui/primitives";
import { PhoneField } from "@/components/ui/PhoneField";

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
const BAR = (n: number, of: number) => <div className="mt-2 h-2 overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,.2)" }}><div className="h-full rounded-full bg-spark" style={{ width: `${(n / of) * 100}%` }} /></div>;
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

const SIGNUP_STEPS = [
  ["name", "What is your name?", "We use it to set up your account."],
  ["email", "What is your email address?", "We send your account messages here."],
  ["username", "Choose a username", "Other people on Tòrkárà see this name. You can change it later."],
  ["gender", "What is your gender?", "This is part of your account details."],
  ["phone", "What is your phone number?", "Optional. You can skip this step."],
  ["password", "Create your password", "You will sign in with your email address and this password."],
  ["age", "Are you at least 18 years old?", "You must be 18 or older to use Tòrkárà. Tick the box to create your account."],
] as const;

/**
 * Sign-up, one question at a time like Seller Center. Answers stay on this page only; creating the account,
 * Google sign-up and checking a username is free all need the authentication service.
 */
function Signup() {
  const [i, setI] = useState(0);
  const [f, setF] = useState({ first: "", last: "", email: "", gender: "", adult: false, username: "", phone: "", pw: "", pw2: "" });
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }));
  const [key, q, h] = SIGNUP_STEPS[i]!;
  const n = SIGNUP_STEPS.length;
  const ok = ({
    name: !!f.first.trim() && !!f.last.trim(),
    email: EMAIL.test(f.email),
    gender: !!f.gender,
    age: f.adult,
    username: USERNAME.test(f.username),
    password: f.pw.length >= 8 && f.pw === f.pw2,
  } as Record<string, boolean>)[key] ?? true;
  const last = i === n - 1;
  const go = (d: number) => { setI(i + d); window.scrollTo({ top: 0 }); };
  const body: Record<string, ReactNode> = {
    name: (
      <div className="grid gap-x-4 sm:grid-cols-2">
        <label className="mt-3 block text-sm text-muted">First name<Req /><input className="fld" autoComplete="given-name" placeholder="First name" value={f.first} onChange={(e) => set("first", e.target.value)} /></label>
        <label className="mt-3 block text-sm text-muted">Last name<Req /><input className="fld" autoComplete="family-name" placeholder="Last name" value={f.last} onChange={(e) => set("last", e.target.value)} /></label>
      </div>
    ),
    email: <label className="mt-3 block text-sm text-muted">Email address<Req /><input className="fld" type="email" autoComplete="email" placeholder="you@example.com" value={f.email} onChange={(e) => set("email", e.target.value)} /></label>,
    gender: (
      <div role="radiogroup" aria-label="Gender" className="flex flex-wrap gap-2">
        {GENDERS.map((g) => <button key={g} type="button" role="radio" aria-checked={f.gender === g} onClick={() => set("gender", g)} className={`rounded-full border-2 px-4 py-2 text-sm font-bold ${f.gender === g ? "border-brand bg-tint" : "border-line"}`}>{g}</button>)}
      </div>
    ),
    age: (
      <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-3.5 text-sm font-semibold ${f.adult ? "border-brand bg-tint" : "border-line bg-panel"}`}>
        <input type="checkbox" checked={f.adult} onChange={(e) => set("adult", e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" style={{ accentColor: "#275EED" }} />
        <span>I confirm that I am at least 18 years old.</span>
      </label>
    ),
    username: (
      <>
        <label className="mt-3 block text-sm text-muted">Username<Req />
          <span className="mt-1 flex items-center rounded-xl border-2 border-line bg-panel focus-within:border-brand"><span className="pl-3 font-bold text-muted">@</span><input className="min-w-0 flex-1 bg-transparent p-3 !outline-none focus:!outline-none" value={f.username} maxLength={30} spellCheck={false} autoComplete="username" placeholder="e.g. chidi.drives" onChange={(e) => set("username", e.target.value.toLowerCase().replace(/[^a-z0-9._]/g, ""))} /></span>
        </label>
        <p className="mt-1 text-xs text-muted">3 to 30 characters: letters, numbers, dots or underscores.</p>
      </>
    ),
    phone: <div className="mt-3 text-sm text-muted"><label htmlFor="aph">Phone number <span className="text-xs">(optional)</span></label><PhoneField id="aph" value={f.phone} onChange={(v) => set("phone", v)} /></div>,
    password: (
      <>
        <label className="mt-3 block text-sm text-muted">Password<Req /><PasswordInput auto="new-password" placeholder="At least 8 characters" value={f.pw} onChange={(v) => set("pw", v)} /></label>
        <label className="mt-3 block text-sm text-muted">Confirm password<Req /><PasswordInput auto="new-password" placeholder="Type it again" value={f.pw2} onChange={(v) => set("pw2", v)} /></label>
        {f.pw.length > 0 && f.pw.length < 8 ? <p className="ferr" role="alert">Your password must be at least 8 characters.</p> : f.pw2 && f.pw !== f.pw2 ? <p className="ferr" role="alert">The passwords do not match.</p> : null}
      </>
    ),
  };
  return (
    <AuthFrame deskHeading={false} eyebrow="JOIN TÒRKÁRÀ" title={`Question ${i + 1} of ${n}`} sub="Create your account in a few short questions."
      {...AUTH_ASIDE}
      asideExtra={<div className="mt-8 max-w-sm"><p className="text-sm font-bold">Question {i + 1} of {n}</p>{BAR(i + 1, n)}</div>}
      headerExtra={<div className="mt-4">{BAR(i + 1, n)}</div>}
      back={{ href: "/", label: "Back to store" }}>
      <form onSubmit={(e) => { e.preventDefault(); if (ok && !last) go(1); }}>
        {i === 0 && <><Tabs signup /><Google divider="Or use email" /></>}
        <h2 className="font-display text-2xl font-extrabold sm:text-3xl">{q}</h2>
        <p className="mb-3 mt-2 text-muted">{h}</p>
        {body[key]}
        <div className="mt-6 flex justify-between gap-3">
          {i > 0 ? <button type="button" className="btn bl" onClick={() => go(-1)}><Icon name="arrow-left" size={16} />Back</button> : <span />}
          {last ? (ok ? <PendingButton>Create account</PendingButton> : <button type="button" className="btn bs" disabled>Create account</button>) : <button type="submit" className="btn bs" disabled={!ok}>{key === "phone" && !f.phone ? "Skip" : "Continue"}</button>}
        </div>
        {i === 0 && <p className="mt-4 text-sm text-muted">Want to sell parts? <Link href="/seller" className="font-extrabold text-brand">Open Seller Center</Link></p>}
      </form>
    </AuthFrame>
  );
}

/** Sign-in, one question at a time (email, then password). Signing in and Google sign-in need the authentication service. */
function Signin() {
  const [i, setI] = useState(0);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const ok = i === 0 ? EMAIL.test(email) : pw.length > 0;
  return (
    <AuthFrame deskHeading={false} eyebrow="WELCOME BACK" title="Sign in to Tòrkárà" sub="Sign in to follow your orders, use your wallet and find the right part."
      {...AUTH_ASIDE} back={{ href: "/", label: "Back to store" }}>
      <form onSubmit={(e) => { e.preventDefault(); if (i === 0 && ok) setI(1); }}>
        {i === 0 && <><Tabs signup={false} /><Google /></>}
        <h2 className="font-display text-2xl font-extrabold sm:text-3xl">{i === 0 ? "Welcome back. What is your email address?" : "What is your password?"}</h2>
        <p className="mb-3 mt-2 text-muted">{i === 0 ? "Sign in to follow your orders, use your wallet and find the right part." : "Enter the password for your account."}</p>
        {i === 0 ? (
          <label className="mt-3 block text-sm text-muted">Email address<Req /><input className="fld" type="email" autoComplete="username" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        ) : (
          <>
            <label className="mt-3 block text-sm text-muted">Password<Req /><PasswordInput auto="current-password" value={pw} onChange={setPw} /></label>
            <p className="mt-2 text-sm text-muted">Forgot it? <Link href="/reset" className="font-extrabold text-brand">Reset password</Link></p>
          </>
        )}
        <div className="mt-6 flex justify-between gap-3">
          {i > 0 ? <button type="button" className="btn bl" onClick={() => setI(0)}><Icon name="arrow-left" size={16} />Back</button> : <span />}
          {i === 0 ? <button type="submit" className="btn bs" disabled={!ok}>Continue</button> : <PendingButton>Sign in</PendingButton>}
        </div>
        {i === 0 && <p className="mt-4 text-sm text-muted">Want to sell parts? <Link href="/seller" className="font-extrabold text-brand">Open Seller Center</Link></p>}
      </form>
    </AuthFrame>
  );
}

/** Sign-in / sign-up screen. Answers stay on the page; submitting needs the authentication service. */
export function AuthPage({ mode }: { mode: "login" | "signup" }) {
  return mode === "signup" ? <Signup /> : <Signin />;
}
