"use client";
import { NoSubmitForm } from "@/components/auth/NoSubmitForm";
import { PasswordInput } from "@/components/ui/PasswordField";
import { Fld, Section } from "./formkit";
import Link from "next/link";
import { AuthFrame } from "./AuthFrame";
import { PendingButton } from "@/components/ui/primitives";

/** Seller Center sign-in on one screen: email and password together. Signing in needs the authentication service. */
export function SellerLogin() {
  return (
    <AuthFrame deskHeading={false} eyebrow="SELLER CENTER" title="Sign in to your store" sub="Sign in to see your listings, orders and payouts."
      asideTitle="Sell spare parts to buyers across Africa." asideText="List your parts, reach verified buyers and get paid safely." pills={["Tòrkárà Shield", "Simple commission"]}
      back={{ href: "/seller", label: "About Seller Center" }}
      asideExtra={<Link href="/seller/register" className="mt-6 inline-block text-sm font-bold text-white underline">New here? Open a store</Link>}>
      <NoSubmitForm>
        <p className="font-display text-xs font-bold tracking-widest text-spark">SIGN IN</p>
        <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">Welcome back. Ready to manage your store?</h2>
        <p className="mb-5 mt-2 text-muted">Sign in to see your listings, orders and payouts.</p>
        <Section title="Your account">
          <Fld label="Email address" req><input className="fld" type="email" placeholder="you@example.com" autoComplete="username" required /></Fld>
          <Fld label="Password" req><PasswordInput auto="current-password" /></Fld>
          <p className="mt-2 text-right text-sm"><Link href="/reset" className="font-extrabold text-brand">Reset password</Link></p>
        </Section>
        <div className="mt-6"><PendingButton className="w-full">Sign in</PendingButton></div>
        <p className="mt-4 text-center text-sm text-muted">New to Tòrkárà? <Link href="/seller/register" className="font-extrabold text-brand">Open a store</Link></p>
      </NoSubmitForm>
    </AuthFrame>
  );
}
