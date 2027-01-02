"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { CodeBoxes, codeComplete, codeOf, emptyCode } from "@/components/auth/CodeBoxes";
import { Fld, PasswordRules, Section } from "@/components/auth/formkit";
import { PasswordInput } from "@/components/ui/PasswordField";
import { authErrorText, authService, type TotpEnrolment } from "@/lib/auth/services";

/**
 * Staff invitation and authenticator set-up. Steps: 1 password (only when an invitation link was opened), 2 authenticator, 3 backup codes.
 * The single-use invitation token is read from the address fragment (#token=…), which browsers never send to a server, and is removed from the address bar at once.
 */
export function StaffInvite() {
  const token = useRef("");
  const [hasToken, setHasToken] = useState<boolean | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [enrol, setEnrol] = useState<TotpEnrolment | null>(null);
  const [code, setCode] = useState<string[]>(emptyCode());
  const [backup, setBackup] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    const m = /(?:^#|&)token=([^&]+)/.exec(window.location.hash);
    if (m?.[1]) { token.current = decodeURIComponent(m[1]); window.history.replaceState(null, "", window.location.pathname); }
    setHasToken(!!token.current);
    if (!token.current) setStep(2);
  }, []);

  const startEnrol = async () => {
    setBusy(true); setErr("");
    try { setEnrol(await authService.totpEnrolStart()); }
    catch (e) { setErr(authErrorText(e)); }
    setBusy(false);
  };
  useEffect(() => { if (step === 2 && hasToken !== null && !enrol) void startEnrol(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [step, hasToken]);

  const setPassword = async () => {
    if (pw.length < 8 || pw !== pw2) { setErr("Use at least 8 characters and enter the same password twice."); return; }
    setBusy(true); setErr("");
    try { await authService.acceptInvitation(token.current, pw); token.current = ""; setPw(""); setPw2(""); setStep(2); }
    catch (e) { setErr(authErrorText(e, "This invitation is not valid or has expired. Ask an admin for a new one.")); }
    setBusy(false);
  };
  const confirm = async () => {
    setBusy(true); setErr("");
    try { const r = await authService.totpEnrolConfirm(codeOf(code)); setBackup(r.backupCodes); setStep(3); }
    catch (e) { setErr(authErrorText(e, "That code did not work.")); setCode(emptyCode()); }
    setBusy(false);
  };

  const total = hasToken ? 3 : 2;
  const n = hasToken ? step : step - 1;
  const titles = { 1: "Choose your password", 2: "Set up your authenticator", 3: "Save your backup codes" } as const;
  const intro = {
    1: "You were invited to the Tòrkárà Master Dashboard. Choose a password to start.",
    2: "Scan or enter the key in an authenticator app, then type the 6-digit code it shows.",
    3: "Each backup code works once if you lose your device. They are shown only now.",
  } as const;
  const grouped = enrol?.secret.replace(/\s/g, "").replace(/(.{4})/g, "$1 ").trim();

  return (
    <AuthFrame deskHeading={false} eyebrow="STAFF" title={titles[step]} sub={intro[step]} asideTitle="Welcome to the team." asideText="Secure your account once, then sign in with your password and authenticator." pills={["Tòrkárà Shield", "Staff only"]} back={{ href: "/staff/signin", label: "Staff sign in" }}>
      <p className="font-display text-xs font-bold tracking-widest text-spark">STEP {n} OF {total}</p>
      <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">{titles[step]}</h2>
      <p className="mb-5 mt-2 text-muted">{intro[step]}</p>

      {step === 1 && (
        <form noValidate onSubmit={(e) => { e.preventDefault(); void setPassword(); }}>
          <Section title="New password">
            <div className="grid gap-x-4 sm:grid-cols-2">
              <Fld label="Password" req><PasswordInput auto="new-password" placeholder="At least 8 characters" minLength={8} value={pw} onChange={setPw} /></Fld>
              <Fld label="Confirm password" req><PasswordInput auto="new-password" placeholder="Type it again" value={pw2} onChange={setPw2} /></Fld>
            </div>
            <PasswordRules pw={pw} pw2={pw2} />
          </Section>
          {err && <p className="ferr mt-3" role="alert">{err}</p>}
          <div className="mt-6"><button type="submit" className="btn bs w-full" disabled={busy}>{busy ? "Saving…" : "Continue"}</button></div>
        </form>
      )}

      {step === 2 && (
        <form noValidate onSubmit={(e) => { e.preventDefault(); if (codeComplete(code) && enrol) void confirm(); }}>
          <Section title="Your key" hint="Add it to an authenticator app such as Google Authenticator, Microsoft Authenticator or Authy.">
            {enrol ? (
              <div className="rounded-xl bg-tint p-4">
                <p className="text-xs font-bold text-muted">Setup key</p>
                <p className="mt-1 break-all font-display text-lg font-extrabold tracking-wider" aria-label="Authenticator setup key">{grouped}</p>
                {enrol.otpauthUri.startsWith("otpauth://") && <a className="btn bl sm mt-3" href={enrol.otpauthUri}>Open in authenticator app</a>}
              </div>
            ) : busy ? <p className="text-sm text-muted">Preparing your key…</p>
              : <button type="button" className="btn bl" onClick={() => void startEnrol()}>Try again</button>}
          </Section>
          <Section title="Confirm the code"><CodeBoxes label="6-digit authenticator code" value={code} onChange={setCode} /></Section>
          {err && <p className="ferr mt-3" role="alert">{err}</p>}
          <div className="mt-6"><button type="submit" className="btn bs w-full" disabled={busy || !enrol || !codeComplete(code)}>{busy ? "Checking…" : "Confirm and continue"}</button></div>
        </form>
      )}

      {step === 3 && (
        <div>
          <ul className="grid grid-cols-2 gap-2 rounded-xl bg-tint p-4 font-display font-extrabold tracking-wider" aria-label="Backup codes">
            {backup.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <p className="mt-3 text-sm text-muted">Store them somewhere safe, away from this device. Tòrkárà cannot show them again.</p>
          <Link href="/staff/signin" className="btn bs mt-6 w-full">I have saved them. Go to sign in</Link>
        </div>
      )}
    </AuthFrame>
  );
}
