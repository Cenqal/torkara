"use client";
import { NoSubmitForm } from "@/components/auth/NoSubmitForm";
import { PasswordInput } from "@/components/ui/PasswordField";
import { Req } from "@/components/ui/Req";
import Link from "next/link";
import { AuthFrame } from "./AuthFrame";
import { PendingButton } from "@/components/ui/primitives";

/** Seller Center sign-in: email and password on one page, like the buyer sign-in. Signing in needs the authentication service. */
export function SellerLogin() {
  return (
    <AuthFrame deskHeading={false} eyebrow="SELLER CENTER" title="Sign in to your store" sub="Use the email address and password on your seller account."
      asideTitle="Sell spare parts to buyers across Africa." asideText="List your parts, reach verified buyers and get paid safely." pills={["Tòrkárà Shield", "Simple commission"]}
      back={{ href: "/seller", label: "About Seller Center" }}
      asideExtra={<Link href="/seller/register" className="mt-6 inline-block text-sm font-bold text-white underline">New here? Open a store</Link>}>
      <NoSubmitForm>
        <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Welcome back. How do you sign in?</h2>
        <p className="mb-2 mt-2 text-muted">Use the email address and password on your seller account.</p>
        <label htmlFor="sle" className="mt-3 block text-sm text-muted">Email address<Req /><input id="sle" className="fld" type="email" placeholder="you@example.com" autoComplete="username" required aria-required="true" /></label>
        <div className="mt-3">
          <div className="flex items-center justify-between gap-3 text-sm">
            <label htmlFor="slp" className="text-muted">Password<Req /></label>
            <Link href="/reset" className="-my-3 inline-flex min-h-[44px] items-center font-extrabold text-brand">Forgot password?</Link>
          </div>
          <PasswordInput id="slp" auto="current-password" />
        </div>
        <PendingButton className="mt-5 w-full">Sign in</PendingButton>
      </NoSubmitForm>
    </AuthFrame>
  );
}
