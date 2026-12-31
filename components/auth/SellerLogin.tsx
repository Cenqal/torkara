"use client";
import { NoSubmitForm } from "@/components/auth/NoSubmitForm";
import { PasswordInput } from "@/components/ui/PasswordField";
import { Req } from "@/components/ui/Req";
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
        <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Welcome back. Ready to manage your store?</h2>
        <p className="mb-2 mt-2 text-muted">Sign in to see your listings, orders and payouts.</p>
        <label className="mt-3 block text-sm text-muted">Email address<Req /><input className="fld" type="email" placeholder="you@example.com" autoComplete="username" required /></label>
        <label className="mt-3 block text-sm text-muted">Password<Req /><PasswordInput auto="current-password" /></label>
        <p className="mt-2 text-right text-sm"><Link href="/reset" className="font-extrabold text-brand">Reset password</Link></p>
        <div className="mt-4"><PendingButton className="w-full">Sign in</PendingButton></div>
        <p className="mt-4 text-center text-sm text-muted">New to Tòrkárà? <Link href="/seller/register" className="font-extrabold text-brand">Open a store</Link></p>
      </NoSubmitForm>
    </AuthFrame>
  );
}
