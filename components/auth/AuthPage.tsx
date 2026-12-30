"use client";
import { NoSubmitForm } from "@/components/auth/NoSubmitForm";
import { Req } from "@/components/ui/Req";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { PasswordInput } from "@/components/ui/PasswordField";
import { PendingButton } from "@/components/ui/primitives";
import { PhoneField } from "@/components/ui/PhoneField";

function Google() {
  return (
    <>
      <button type="button" disabled aria-disabled="true" className="btn bl w-full !border-line !text-ink">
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
      {label}<Req />
      <input id={id} className="fld" type={type} placeholder={placeholder} autoComplete={auto} required aria-required="true" />
    </label>
  );
}

function PwField({ label, id, placeholder, auto }: { label: string; id: string; placeholder?: string; auto?: string }) {
  return (
    <label htmlFor={id} className="mt-3 block text-sm text-muted">
      {label}<Req />
      <PasswordInput id={id} placeholder={placeholder} auto={auto} />
    </label>
  );
}

const BAR = (n: number) => <div className="mt-2 h-2 overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,.2)" }}><div className="h-full rounded-full bg-spark" style={{ width: `${(n / 2) * 100}%` }} /></div>;
const AUTH_ASIDE = { asideTitle: "Parts from verified sellers, across Africa.", asideText: "Tell us where you are and we set your currency, language and delivery options.", pills: ["Tòrkárà Shield", "Across Africa"] };

function Tabs({ signup }: { signup: boolean }) {
  return (
    <div className="mb-4 grid grid-cols-2 gap-2">
      <Link href="/signup" className={`btn ${signup ? "bb" : "bl"}`}>Sign up</Link>
      <Link href="/login" className={`btn ${!signup ? "bb" : "bl"}`}>Sign in</Link>
    </div>
  );
}

/** Two-step sign-up: your details, then account security. Fields are checked before moving on; creating the account needs the authentication service. */
function Signup() {
  const [step, setStep] = useState(0);
  const go = (n: number) => { setStep(n); window.scrollTo({ top: 0 }); };
  return (
    <AuthFrame deskHeading={false} eyebrow="SIGN UP" title={`Question ${step + 1} of 2`} sub="Create your Tòrkárà account in two short steps."
      {...AUTH_ASIDE}
      asideExtra={<div className="mt-8 max-w-sm"><p className="text-sm font-bold">Question {step + 1} of 2</p>{BAR(step + 1)}</div>}
      headerExtra={<div className="mt-4">{BAR(step + 1)}</div>}
      back={{ href: "/", label: "Back to store" }}>
      <NoSubmitForm onValid={() => { if (step === 0) go(1); }}>
        {/* Both steps stay mounted so nothing typed is lost; the hidden step is disabled so it is not checked. */}
        <fieldset disabled={step !== 0} hidden={step !== 0} className="m-0 min-w-0 border-0 p-0">
          <Tabs signup />
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">What is your name?</h2>
          <p className="mb-2 mt-2 text-muted">We use your name and email address to set up your account.</p>
          <Google />
          <div className="grid gap-x-4 sm:grid-cols-2">
            <Field id="afn" label="First name" placeholder="First name" auto="given-name" />
            <Field id="aln" label="Last name" placeholder="Last name" auto="family-name" />
          </div>
          <Field id="ae" label="Email address" type="email" placeholder="you@example.com" auto="email" />
          <button type="submit" className="btn bs mt-6 w-full">Continue</button>
        </fieldset>
        <fieldset disabled={step !== 1} hidden={step !== 1} className="m-0 min-w-0 border-0 p-0">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Secure your account</h2>
          <p className="mb-2 mt-2 text-muted">Choose a username and a password you will use to sign in.</p>
          <label htmlFor="aun" className="mt-3 block text-sm text-muted">Username<Req />
            <input id="aun" className="fld" type="text" placeholder="e.g. chidi.drives" autoComplete="username" maxLength={30} spellCheck={false} required aria-required="true" onChange={(e) => { e.target.value = e.target.value.toLowerCase().replace(/[^a-z0-9._]/g, ""); }} />
          </label>
          <label htmlFor="ag" className="mt-3 block text-sm text-muted">Gender<Req />
            <select id="ag" className="fld sel" required defaultValue="" aria-required="true">
              <option value="" disabled>Select gender</option>
              <option>Male</option><option>Female</option><option>Prefer not to say</option>
            </select>
          </label>
          <div className="mt-3 text-sm text-muted">
            <label htmlFor="aph">Phone number <span className="text-xs">(optional)</span></label>
            <PhoneField id="aph" />
          </div>
          <PwField id="apw" label="Password" placeholder="At least 8 characters" auto="new-password" />
          <PwField id="apw2" label="Confirm password" placeholder="Type it again" auto="new-password" />
          <div className="mt-6 flex justify-between gap-3">
            <button type="button" className="btn bl" onClick={() => go(0)}><Icon name="arrow-left" size={16} />Back</button>
            <PendingButton>Create account</PendingButton>
          </div>
        </fieldset>
        <p className="mt-4 text-sm text-muted">Want to sell parts? <Link href="/seller" className="font-extrabold text-brand">Open Seller Center</Link></p>
      </NoSubmitForm>
    </AuthFrame>
  );
}

/** Sign-in / sign-up screen. Forms are laid out and validated by the browser only; submitting needs the authentication service. */
export function AuthPage({ mode }: { mode: "login" | "signup" }) {
  if (mode === "signup") return <Signup />;
  return (
    <AuthFrame eyebrow="WELCOME BACK" title="Sign in to Tòrkárà" sub="Parts from verified sellers, protected by Tòrkárà Shield." {...AUTH_ASIDE} back={{ href: "/", label: "Back to store" }}>
      <NoSubmitForm>
        <Tabs signup={false} />
        <Google />
        <Field id="ae" label="Email address" type="email" placeholder="you@example.com" auto="email" />
        <div className="mt-3">
          <div className="flex items-center justify-between gap-3 text-sm">
            <label htmlFor="apw" className="text-muted">Password<Req /></label>
            <Link href="/reset" className="-my-3 inline-flex min-h-[44px] items-center font-extrabold text-brand">Forgot password?</Link>
          </div>
          <PasswordInput id="apw" auto="current-password" />
        </div>
        <PendingButton className="mt-5 w-full">Sign in</PendingButton>
        <p className="mt-4 text-sm text-muted">Want to sell parts? <Link href="/seller" className="font-extrabold text-brand">Open Seller Center</Link></p>
      </NoSubmitForm>
    </AuthFrame>
  );
}
