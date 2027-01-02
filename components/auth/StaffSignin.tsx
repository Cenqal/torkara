"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { CodeBoxes, codeComplete, codeOf, emptyCode } from "@/components/auth/CodeBoxes";
import { Fld, Section, SigninPassword } from "@/components/auth/formkit";
import { authErrorText, authService } from "@/lib/auth/services";

/** Staff sign-in: password first, then the authenticator code. Staff land on the Master Dashboard only after the server accepts both. */
export function StaffSignin() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [code, setCode] = useState<string[]>(emptyCode());
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const signin = async () => {
    if (!/^\S+@\S+\.\S+$/.test(email.trim()) || !pw) { setErr("Enter your staff email and password."); return; }
    setBusy(true); setErr("");
    try {
      const r = await authService.staffSignin(email.trim(), pw);
      if (r.requires === "totp") setStep(2);
      else if (r.requires === "totp_enrolment") router.push("/staff/invite");
      else router.push("/dashboard/admin");
    } catch (e) { setErr(authErrorText(e, "Those details did not work.")); }
    setBusy(false);
  };
  const totp = async () => {
    setBusy(true); setErr("");
    try { await authService.staffTotp(codeOf(code)); router.push("/dashboard/admin"); }
    catch (e) { setErr(authErrorText(e, "That code did not work.")); setCode(emptyCode()); }
    setBusy(false);
  };

  return (
    <AuthFrame deskHeading={false} eyebrow="STAFF" title="Staff sign in" sub="Master Dashboard access for Tòrkárà staff." asideTitle="Staff sign in" asideText="Master Dashboard access for Tòrkárà staff." pills={["Tòrkárà Shield", "Staff only"]} back={{ href: "/", label: "Back to store" }}>
      <p className="font-display text-xs font-bold tracking-widest text-spark">STAFF · STEP {step} OF 2</p>
      <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">{step === 1 ? "Staff sign in" : "Enter your authenticator code"}</h2>
      <p className="mb-5 mt-2 text-muted">{step === 1 ? "Master Dashboard access for Tòrkárà staff." : "Open your authenticator app and enter the 6-digit code for Tòrkárà."}</p>
      {step === 1 ? (
        <form noValidate onSubmit={(e) => { e.preventDefault(); void signin(); }}>
          <Section title="Your account">
            <Fld label="Staff email" req><input className="fld" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></Fld>
            <SigninPassword value={pw} onChange={setPw} />
          </Section>
          {err && <p className="ferr mt-3" role="alert">{err}</p>}
          <div className="mt-6"><button type="submit" className="btn bs w-full" disabled={busy}>{busy ? "Checking…" : "Continue"}</button></div>
        </form>
      ) : (
        <form noValidate onSubmit={(e) => { e.preventDefault(); if (codeComplete(code)) void totp(); }}>
          <Section title="Authenticator code"><CodeBoxes label="6-digit authenticator code" value={code} onChange={setCode} /></Section>
          {err && <p className="ferr mt-3" role="alert">{err}</p>}
          <div className="mt-6"><button type="submit" className="btn bs w-full" disabled={busy || !codeComplete(code)}>{busy ? "Checking…" : "Sign in"}</button></div>
          <button type="button" className="btn bl mt-3 w-full" onClick={() => { setStep(1); setCode(emptyCode()); setErr(""); }}>Back</button>
          <p className="mt-3 text-xs text-muted">Lost your device? Ask a Tòrkárà admin to reset your authenticator. A backup code also works in the box above.</p>
        </form>
      )}
    </AuthFrame>
  );
}
