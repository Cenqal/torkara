import { AuthFrame } from "@/components/auth/AuthFrame";
import { NoSubmitForm } from "@/components/auth/NoSubmitForm";
import { Fld, Section, SigninPassword } from "@/components/auth/formkit";
import { PendingButton } from "@/components/ui/primitives";

export const metadata = { title: "Staff sign in | Tòrkárà" };

export default function StaffSigninPage() {
  return (
    <AuthFrame deskHeading={false} eyebrow="STAFF" title="Staff sign in" sub="Master Dashboard access for Tòrkárà staff." asideTitle="Staff sign in" asideText="Master Dashboard access for Tòrkárà staff." pills={["Tòrkárà Shield", "Staff only"]} back={{ href: "/", label: "Back to store" }}>
      <NoSubmitForm>
        <p className="font-display text-xs font-bold tracking-widest text-spark">STAFF</p>
        <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">Staff sign in</h2>
        <p className="mb-5 mt-2 text-muted">Master Dashboard access for Tòrkárà staff.</p>
        <Section title="Your account">
          <Fld label="Staff email" req><input className="fld" type="email" autoComplete="username" required /></Fld>
          <SigninPassword />
        </Section>
        <div className="mt-6"><PendingButton className="w-full">Sign in</PendingButton></div>
      </NoSubmitForm>
    </AuthFrame>
  );
}
