import Link from "next/link";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { NoSubmitForm } from "@/components/auth/NoSubmitForm";
import { Fld, Section } from "@/components/auth/formkit";
import { PendingButton } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Reset your password | Tòrkárà" };

export default function ResetPage() {
  return (
    <AuthFrame deskHeading={false} eyebrow="ACCOUNT RECOVERY" title="Reset your password" sub="Enter the email address on your account and we will send you a 6-digit code."
      asideTitle="Locked out? We’ll get you back in." asideText="One secure reset for buyers and sellers. Use the email address on your account." pills={["Tòrkárà Shield", "Across Africa"]}
      back={{ href: "/signin", label: "Back to sign in" }}>
      <NoSubmitForm>
        <p className="font-display text-xs font-bold tracking-widest text-spark">ACCOUNT RECOVERY</p>
        <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">Forgot your password?</h2>
        <p className="mb-5 mt-2 text-muted">Enter the email address on your account and we will send you a 6-digit code to reset it.</p>
        <Section title="Your account">
          <Fld label="Email address" req><input className="fld" type="email" placeholder="you@example.com" autoComplete="email" required /></Fld>
        </Section>
        <div className="mt-6"><PendingButton className="w-full">Send reset code</PendingButton></div>
        <p className="mt-4 text-center text-sm"><Link href="/signin" className="inline-flex min-h-[44px] items-center gap-1.5 font-extrabold text-brand"><Icon name="arrow-left" size={16} />Back to sign in</Link></p>
      </NoSubmitForm>
    </AuthFrame>
  );
}
