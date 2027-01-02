"use client";
import Link from "next/link";
import { useState } from "react";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { CodeBoxes, codeComplete, codeOf, emptyCode } from "@/components/auth/CodeBoxes";
import { Fld, Section } from "@/components/auth/formkit";
import { authErrorText, authService } from "@/lib/auth/services";

/** Confirm an email address with the 6-digit code we sent. Verified only when the server accepts the code. */
export function VerifyEmail() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState<string[]>(emptyCode());
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [done, setDone] = useState(false);
  const emailOk = /^\S+@\S+\.\S+$/.test(email.trim());

  const verify = async () => {
    setBusy(true); setNote(null);
    try { await authService.verifyEmail(email.trim(), codeOf(code)); setDone(true); }
    catch (e) { setNote({ ok: false, text: authErrorText(e, "That code did not work. Check it or ask for a new one.") }); }
    setBusy(false);
  };
  const resend = async () => {
    if (!emailOk) { setNote({ ok: false, text: "Enter your email address first." }); return; }
    setBusy(true); setNote(null);
    try { const r = await authService.resendEmailCode(email.trim()); setNote({ ok: true, text: r.message ?? "If that address is waiting to be confirmed, we have sent a new code." }); setCode(emptyCode()); }
    catch (e) { setNote({ ok: false, text: authErrorText(e) }); }
    setBusy(false);
  };

  return (
    <AuthFrame deskHeading={false} eyebrow="VERIFY YOUR EMAIL" title="Verify your email" sub="Enter the 6-digit code we sent to your email address."
      asideTitle="One quick check." asideText="Confirming your email keeps your account and your money safe." pills={["Tòrkárà Shield", "Across Africa"]} back={{ href: "/signin", label: "Back to sign in" }}>
      <h2 className="font-display text-2xl font-extrabold sm:text-3xl">{done ? "Email verified" : "Check your email"}</h2>
      {done ? (
        <>
          <p className="mb-5 mt-2 text-muted">Your email address is confirmed. You can sign in now.</p>
          <Link href="/signin" className="btn bs w-full">Continue to sign in</Link>
        </>
      ) : (
        <form noValidate onSubmit={(e) => { e.preventDefault(); if (emailOk && codeComplete(code)) void verify(); }}>
          <p className="mb-5 mt-2 text-muted">The code is 6 digits and expires after 10 minutes.</p>
          <Section title="Your account">
            <Fld label="Email address" req><input className="fld" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} /></Fld>
          </Section>
          <Section title="Confirm the code"><CodeBoxes label="6-digit email code" value={code} onChange={setCode} /></Section>
          {note && <p className={note.ok ? "mt-3 text-sm font-bold text-[#1B7F4B]" : "ferr mt-3"} role={note.ok ? "status" : "alert"}>{note.text}</p>}
          <div className="mt-6"><button type="submit" className="btn bs w-full" disabled={busy || !emailOk || !codeComplete(code)}>{busy ? "Checking…" : "Verify email"}</button></div>
          <button type="button" className="btn bl mt-3 w-full" disabled={busy} onClick={() => void resend()}>Send a new code</button>
        </form>
      )}
    </AuthFrame>
  );
}
