import { NoSubmitForm } from "@/components/auth/NoSubmitForm";
import Link from "next/link";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { PendingButton } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
export const metadata = { title: "Reset your password | Tòrkárà" };
export default function ResetPage() {
  return (
    <AuthFrame eyebrow="ACCOUNT RECOVERY" title="Reset your password" sub="Get back into your account in three quick steps." asideTitle="Locked out? We’ll get you back in." asideText="One secure reset for buyers and sellers. Use the email address on your account." pills={["Tòrkárà Shield", "Secure reset"]} back={{ href: "/login", label: "Back to sign in" }}>
      <NoSubmitForm>
        <div className="mb-5" role="img" aria-label="Step 1 of 3"><div className="flex gap-2"><span className="h-1.5 flex-1 rounded-full bg-brand" /><span className="h-1.5 flex-1 rounded-full bg-line" /><span className="h-1.5 flex-1 rounded-full bg-line" /></div><p className="mt-2 text-xs font-bold text-muted">Step 1 of 3 · Find your account</p></div>
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-tint text-brand"><Icon name="lock" size={26} /></div>
        <h2 className="font-display text-2xl font-extrabold">Forgot your password?</h2>
        <p className="mt-2 text-muted">Enter the email address on your account and we’ll send you a 6-digit code to reset it.</p>
        <label className="mt-4 block text-sm text-muted">Email address <span aria-hidden="true">*</span><input className="fld" type="email" placeholder="you@example.com" autoComplete="email" required /></label>
        <PendingButton className="mt-5 w-full" title="Password reset is available when the authentication service is connected">Send reset code</PendingButton>
        <p className="mt-4 text-center"><Link href="/login" className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-extrabold text-brand"><Icon name="arrow-left" size={16} />Back to sign in</Link></p>
      </NoSubmitForm>
    </AuthFrame>
  );
}
