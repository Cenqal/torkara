"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { PendingButton } from "@/components/ui/primitives";
import { COUNTRIES, flagOf } from "@/lib/content/countries";

function Google() {
  return (
    <>
      <button type="button" disabled aria-disabled="true" title="Available when accounts are connected" className="btn bl w-full !border-line !text-ink">
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
        Continue with Google
      </button>
      <div className="my-4 flex items-center gap-3 text-xs font-bold text-muted"><span className="h-px flex-1 bg-line" />or use email<span className="h-px flex-1 bg-line" /></div>
    </>
  );
}

function Field({ label, type = "text", placeholder, auto, id }: { label: string; type?: string; placeholder?: string; auto?: string; id: string }) {
  return (
    <label htmlFor={id} className="mt-3 block text-sm text-muted">
      {label} <span aria-hidden="true">*</span>
      <input id={id} className="fld" type={type} placeholder={placeholder} autoComplete={auto} required aria-required="true" />
    </label>
  );
}

/** Sign-in / sign-up screen. Forms are laid out and validated by the browser only; submitting needs the authentication service. */
export function AuthPage({ mode }: { mode: "login" | "signup" }) {
  const [show, setShow] = useState(false);
  const signup = mode === "signup";
  const eyebrow = signup ? "SIGN UP" : "WELCOME BACK";
  const title = signup ? "Join Tòrkárà" : "Sign in to Tòrkárà";
  const sub = "Parts from verified sellers, protected by Tòrkárà Shield.";
  return (
    <div className="mx-auto min-h-screen max-w-[93rem] lg:grid lg:grid-cols-2 lg:gap-8 lg:p-6">
      <aside className="phd relative hidden flex-col justify-between overflow-hidden rounded-[28px] bg-navy p-10 text-white lg:flex">
        <Link href="/" className="font-display text-2xl font-extrabold text-white">Tòrkárà<span className="text-spark">.</span></Link>
        <div>
          <h1 className="font-display text-4xl font-extrabold leading-tight xl:text-5xl">Parts from verified sellers, across Africa.</h1>
          <p className="mt-4 text-lg" style={{ color: "#C9D4F5" }}>Tell us where you are and we set your currency, language and delivery options.</p>
        </div>
        <div className="flex gap-2"><span className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold">Tòrkárà Shield</span><span className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold">Across Africa</span></div>
      </aside>
      <div className="flex min-w-0 flex-col lg:justify-center">
        <header className="phd relative overflow-hidden bg-navy text-white lg:hidden">
          <div className="mx-auto max-w-xl px-4 pt-5 sm:px-6">
            <div className="flex items-center justify-between">
              <Link href="/" className="font-display text-2xl font-extrabold text-white">Tòrkárà<span className="text-spark">.</span></Link>
              <Link href="/" className="rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-bold text-white">Back to store</Link>
            </div>
          </div>
          <div className="mx-auto max-w-xl px-4 pb-14 pt-6 sm:px-6">
            <p className="font-display text-xs font-bold tracking-widest" style={{ color: "#FFB27A" }}>{eyebrow}</p>
            <h2 className="mt-1 font-display text-3xl font-extrabold leading-tight">{title}</h2>
            <p className="mt-2 text-sm" style={{ color: "#C9D4F5" }}>{sub}</p>
          </div>
        </header>
        <main className="relative mx-auto -mt-8 w-full max-w-xl px-4 pb-10 sm:px-6 lg:mt-0 lg:max-w-md lg:px-0 lg:pb-0">
          <form className="pn !p-5 sm:!p-7 lg:!border-0 lg:!bg-transparent lg:!p-0 lg:!shadow-none" onSubmit={(e) => e.preventDefault()}>
            <div className="mb-4 grid grid-cols-2 gap-2">
              <Link href="/signup" className={`btn ${signup ? "bb" : "bl"}`}>Sign up</Link>
              <Link href="/login" className={`btn ${!signup ? "bb" : "bl"}`}>Sign in</Link>
            </div>
            <Google />
            {signup ? (
              <>
                <div className="grid gap-x-4 sm:grid-cols-2">
                  <Field id="afn" label="First name" placeholder="First name" auto="given-name" />
                  <Field id="aln" label="Last name" placeholder="Last name" auto="family-name" />
                </div>
                <Field id="ae" label="Email" type="email" placeholder="you@example.com" auto="email" />
                <div className="mt-3 text-sm text-muted">
                  <label htmlFor="aph">Phone number <span className="text-xs">(optional)</span></label>
                  <div className="mt-1 flex gap-2">
                    <select className="fld !mt-0 !w-auto max-w-[44%] shrink-0" aria-label="Country code" defaultValue="Nigeria">
                      {COUNTRIES.map((c) => <option key={c[0]} value={c[0]}>{flagOf(c[4])} {c[3]}</option>)}
                    </select>
                    <input id="aph" className="fld !mt-0 min-w-0 flex-1" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="801 234 5678" />
                  </div>
                </div>
                <Field id="apw" label="Password" type="password" placeholder="At least 8 characters" auto="new-password" />
                <Field id="apw2" label="Confirm password" type="password" placeholder="Type it again" auto="new-password" />
              </>
            ) : (
              <>
                <Field id="ae" label="Email address" type="email" placeholder="you@example.com" auto="email" />
                <div className="mt-3">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <label htmlFor="apw" className="text-muted">Password <span aria-hidden="true">*</span></label>
                    <Link href="/reset" className="-my-3 inline-flex min-h-[44px] items-center font-extrabold text-brand">Forgot password?</Link>
                  </div>
                  <span className="relative block">
                    <input id="apw" className="fld !pr-12" type={show ? "text" : "password"} required aria-required="true" autoComplete="current-password" />
                    <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:text-brand" style={{ marginTop: 2 }} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}>
                      <Icon name="eye" size={20} />
                    </button>
                  </span>
                </div>
              </>
            )}
            <PendingButton className="mt-5 w-full" title="Accounts are available when the authentication service is connected">{signup ? "Sign up" : "Sign in"}</PendingButton>
            <p className="mt-3 text-xs text-muted">Accounts switch on when the authentication service is connected.</p>
            <p className="mt-4 text-sm text-muted">Want to sell parts? <Link href="/seller" className="font-extrabold text-brand">Open Seller Center</Link></p>
          </form>
        </main>
      </div>
    </div>
  );
}
