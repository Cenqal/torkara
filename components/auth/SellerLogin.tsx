"use client";
import { useState } from "react";
import { NoSubmitForm } from "@/components/auth/NoSubmitForm";
import { PasswordInput } from "@/components/ui/PasswordField";
import { Req } from "@/components/ui/Req";
import Link from "next/link";
import { AuthFrame } from "./AuthFrame";
import { PendingButton } from "@/components/ui/primitives";

/** Seller Center sign-in: one question at a time (email, then password), like Seller Center sign-up. Signing in needs the authentication service. */
export function SellerLogin() {
  const [step, setStep] = useState(0);
  return (
    <AuthFrame deskHeading={false} eyebrow="SELLER CENTER" title="Sign in to your store" sub={step ? "Enter the password for your seller account." : "Sign in to see your listings, orders and payouts."}
      asideTitle="Sell spare parts to buyers across Africa." asideText="List your parts, reach verified buyers and get paid safely." pills={["Tòrkárà Shield", "Simple commission"]}
      back={{ href: "/seller", label: "About Seller Center" }}
      asideExtra={<Link href="/seller/register" className="mt-6 inline-block text-sm font-bold text-white underline">New here? Open a store</Link>}>
      <NoSubmitForm onValid={() => { if (!step) setStep(1); }}>
        <h2 className="font-display text-2xl font-extrabold sm:text-3xl">{step ? "What is your password?" : "Welcome back. Ready to manage your store?"}</h2>
        <p className="mb-5 mt-2 text-muted">{step ? "Enter the password for your seller account." : "Sign in to see your listings, orders and payouts."}</p>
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
