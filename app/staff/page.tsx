import { PasswordInput } from "@/components/ui/PasswordField";
import { Req } from "@/components/ui/Req";
import { NoSubmitForm } from "@/components/auth/NoSubmitForm";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { PendingButton } from "@/components/ui/primitives";
export const metadata = { title: "Staff sign in | Tòrkárà" };
export default function StaffPage() {
  return (
    <AuthFrame eyebrow="STAFF" title="Staff sign in" sub="Master Dashboard access for Tòrkárà staff." asideTitle="Staff sign in" asideText="Master Dashboard access for Tòrkárà staff." pills={["Tòrkárà Shield", "Staff only"]} back={{ href: "/", label: "Back to store" }} mobileOnlyHeader={false}>
      <NoSubmitForm>
        <label className="mt-3 block text-sm text-muted">Staff email<Req /><input className="fld" type="email" autoComplete="username" required /></label>
        <label className="mt-3 block text-sm text-muted">Password<Req /><PasswordInput auto="current-password" /></label>
        <PendingButton className="mt-5 w-full">Sign in</PendingButton>
      </NoSubmitForm>
    </AuthFrame>
  );
}
