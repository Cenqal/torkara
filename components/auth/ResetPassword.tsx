"use client";
import Link from "next/link";
import { useRef, useState, type ClipboardEvent, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { PasswordInput } from "@/components/ui/PasswordField";
import { PendingButton } from "@/components/ui/primitives";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { NoSubmitForm } from "@/components/auth/NoSubmitForm";
import { Fld, PasswordRules, Section } from "@/components/auth/formkit";

const STEPS = ["Email", "Code", "New password"] as const;

/** Six one-digit boxes for the reset code, with auto-advance, arrow keys, backspace and paste. */
function CodeBoxes({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const put = (from: number, digits: string) => {
    const next = [...value];
    for (let k = 0; k < digits.length && from + k < 6; k++) next[from + k] = digits.charAt(k);
    onChange(next);
    refs.current[Math.min(from + digits.length, 5)]?.focus();
  };
  const key = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowLeft" && i > 0) { e.preventDefault(); refs.current[i - 1]?.focus(); }
    else if (e.key === "ArrowRight" && i < 5) { e.preventDefault(); refs.current[i + 1]?.focus(); }
    else if (e.key === "Backspace" && !value[i] && i > 0) { e.preventDefault(); const next = [...value]; next[i - 1] = ""; onChange(next); refs.current[i - 1]?.focus(); }
  };
  const paste = (i: number, e: ClipboardEvent<HTMLInputElement>) => {
    const digits = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!digits) return;
    e.preventDefault();
    put(i, digits);
  };
  return (
    <div className="mt-2 grid grid-cols-6 gap-2" role="group" aria-label="6-digit reset code">
      {value.map((d, i) => (
        <input key={i} ref={(el) => { refs.current[i] = el; }} className="fld !mt-0 aspect-square !px-0 text-center font-display text-xl font-extrabold"
          type="text" inputMode="numeric" pattern="[0-9]" maxLength={1} autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${i + 1} of 6`} value={d}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, "");
            if (!digits) { const next = [...value]; next[i] = ""; onChange(next); return; }
            put(i, digits);
          }}
          onKeyDown={(e) => key(i, e)} onPaste={(e) => paste(i, e)}
        />
      ))}
    </div>
  );
}

/** Three-step password recovery: email, 6-digit code, then the new password twice. Nothing is sent anywhere yet: sending and checking the code, and resetting, need the authentication service. */
export function ResetPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const codeOk = code.every((d) => /^\d$/.test(d));
  const title = ["Forgot your password?", "Check your email", "Choose a new password"][step - 1];
  const intro = [
    "Enter the email address on your account and we will send you a 6-digit code to reset it.",
    `Enter the 6-digit code sent to ${email} to confirm it’s you.`,
    "Enter and confirm your new password.",
  ][step - 1];

  const go = (n: number) => {
    setStep(n);
    if (n === 2) setCode(Array(6).fill(""));
    if (n === 3) { setPw(""); setPw2(""); }
  };

  return (
    <AuthFrame deskHeading={false} eyebrow="ACCOUNT RECOVERY" title="Reset your password" sub="Enter the email address on your account and we will send you a 6-digit code."
      asideTitle="Locked out? We’ll get you back in." asideText="One secure reset for buyers and sellers. Use the email address on your account." pills={["Tòrkárà Shield", "Across Africa"]}
      back={{ href: "/signin", label: "Back to sign in" }}>
      <ol className="mb-6 flex items-center gap-2" aria-label="Password reset steps">
        {STEPS.map((s, n) => (
          <li key={s} className={`flex items-center gap-2 ${n < STEPS.length - 1 ? "flex-1" : ""}`}>
            <button type="button" disabled={n >= step - 1} onClick={() => go(n + 1)} aria-current={step === n + 1 ? "step" : undefined} aria-label={`Step ${n + 1}: ${s}`}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold ${n < step - 1 ? "bg-brand text-white" : n === step - 1 ? "border-2 border-brand bg-tint text-brand" : "border-2 border-line text-muted"}`}>
              {n < step - 1 ? <Icon name="Check" size={16} /> : n + 1}
            </button>
            <span className={`whitespace-nowrap text-sm font-bold ${n === step - 1 ? "text-ink" : "hidden"}`}>{s}</span>
            {n < STEPS.length - 1 && <span className={`h-0.5 min-w-3 flex-1 rounded-full ${n < step - 1 ? "bg-brand" : "bg-line"}`} aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <p className="font-display text-xs font-bold tracking-widest text-spark">STEP {step} OF {STEPS.length}</p>
      <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">{title}</h2>
      <p className="mb-5 mt-2 text-muted">{intro}</p>

      {step === 1 && (
        <NoSubmitForm onValid={() => go(2)}>
          <Section title="Your account">
            <Fld label="Email address" req>
              <input className="fld" type="email" placeholder="you@example.com" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </Fld>
          </Section>
          <div className="mt-6"><button type="submit" className="btn bs w-full">Send reset code</button></div>
          <Link href="/signin" className="btn bl mt-3 w-full">Back to sign in</Link>
        </NoSubmitForm>
      )}

      {step === 2 && (
        <form noValidate onSubmit={(e) => { e.preventDefault(); if (codeOk) go(3); }}>
          <Section title="Confirm the code" hint="Check your inbox for the 6-digit code.">
            <CodeBoxes value={code} onChange={setCode} />
          </Section>
          <div className="mt-6"><button type="submit" className="btn bs w-full" disabled={!codeOk}>Confirm code</button></div>
          <button type="button" className="btn bl mt-3 w-full" onClick={() => go(1)}>Use a different email</button>
        </form>
      )}

      {step === 3 && (
        <NoSubmitForm>
          <Section title="New password" hint="Use at least 8 characters and enter it twice to confirm.">
            <div className="grid gap-x-4 sm:grid-cols-2">
              <Fld label="New password" req><PasswordInput auto="new-password" placeholder="At least 8 characters" minLength={8} value={pw} onChange={setPw} /></Fld>
              <Fld label="Confirm new password" req><PasswordInput auto="new-password" placeholder="Type it again" value={pw2} onChange={setPw2} /></Fld>
            </div>
            <PasswordRules pw={pw} pw2={pw2} />
          </Section>
          <div className="mt-6"><PendingButton className="w-full">Reset password</PendingButton></div>
          <button type="button" className="btn bl mt-3 w-full" onClick={() => go(2)}>Back to code</button>
          <Link href="/signin" className="btn bl mt-3 w-full">Back to sign in</Link>
        </NoSubmitForm>
      )}
    </AuthFrame>
  );
}
