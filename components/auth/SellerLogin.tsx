"use client";
import { NoSubmitForm } from "@/components/auth/NoSubmitForm";
import { PasswordInput } from "@/components/ui/PasswordField";
import { Req } from "@/components/ui/Req";
import Link from "next/link";
import { useState } from "react";
import { AuthFrame } from "./AuthFrame";
import { PendingButton } from "@/components/ui/primitives";

export function SellerLogin() {
  const [step, setStep] = useState(0);
  return (
    <AuthFrame deskHeading={false} eyebrow="SELLER CENTER" title={step ? "Enter your password" : "Welcome back. How do you sign in?"} sub={step ? "Forgot it? Reset your password below." : "Use the email address on your seller account."}
      asideTitle="Sell spare parts to buyers across Africa." asideText="List your parts, reach verified buyers and get paid safely." pills={["Tòrkárà Shield", "Simple commission"]}
      back={{ href: "/seller", label: "About Seller Center" }}
      asideExtra={<Link href="/seller/register" className="mt-6 inline-block text-sm font-bold text-white underline">New here? Open a store</Link>}>
      <NoSubmitForm onValid={() => { if (!step) setStep(1); }}>
        <p className="mb-2 text-xs font-bold text-muted">Step {step + 1} of 2</p>
        {step === 0 ? (
          <label className="block text-sm text-muted">Email address<Req /><input className="fld" type="email" placeholder="you@example.com" autoComplete="username" required /></label>
        ) : (
          <>
            <label className="block text-sm text-muted">Password<Req /><PasswordInput auto="current-password" /></label>
            <p className="mt-2 text-sm text-muted">Forgot it? <Link href="/reset" className="font-extrabold text-brand">Reset password</Link></p>
          </>
        )}
        <div className="mt-5 flex gap-2">
          {step === 1 && <button type="button" className="btn bl" onClick={() => setStep(0)}>Back</button>}
          {step === 0 ? <button type="submit" className="btn bs flex-1">Continue</button> : <PendingButton className="flex-1">Sign in</PendingButton>}
        </div>
      </NoSubmitForm>
    </AuthFrame>
  );
}
