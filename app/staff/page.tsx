import { NoSubmitForm } from "@/components/auth/NoSubmitForm";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { PendingButton } from "@/components/ui/primitives";
export const metadata = { title: "Staff sign in | Tòrkárà" };
export default function StaffPage() {
  return (
    <AuthFrame eyebrow="STAFF" title="Staff sign in" sub="Master Dashboard access for Tòrkárà staff." asideTitle="Staff sign in" asideText="Master Dashboard access for Tòrkárà staff." pills={["Tòrkárà Shield", "Staff only"]} back={{ href: "/", label: "Back to store" }} mobileOnlyHeader={false}>
      <NoSubmitForm>
        <label className="mt-3 block text-sm text-muted">Staff email <span aria-hidden="true">*</span><input className="fld" type="email" autoComplete="username" required /></label>
        <label className="mt-3 block text-sm text-muted">Password <span aria-hidden="true">*</span><input className="fld" type="password" autoComplete="current-password" required /></label>
        <PendingButton className="mt-5 w-full" title="Staff sign-in is available when the authentication service is connected">Sign in</PendingButton>
        <p className="mt-3 text-xs text-muted">Staff sign-in switches on when the authentication service is connected.</p>
      </NoSubmitForm>
    </AuthFrame>
  );
}
