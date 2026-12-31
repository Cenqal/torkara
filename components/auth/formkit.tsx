"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { PasswordInput } from "@/components/ui/PasswordField";
import { Icon } from "@/components/ui/Icon";
import { Req } from "@/components/ui/Req";
import type { Availability } from "@/lib/availability";

/** Small building blocks shared by the buyer and seller sign-up forms, so both read as one family. */

/** A titled group of fields: eyebrow-style title, optional hint, then the fields. */
export function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="mt-7 first:mt-0" aria-label={title}>
      <div className="flex items-center gap-3">
        <h3 className="font-display text-xs font-bold tracking-widest text-spark">{title.toUpperCase()}</h3>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>
      {hint && <p className="mt-2 text-sm text-muted">{hint}</p>}
      <div>{children}</div>
    </section>
  );
}

/** Label, control and either an error (once the field has been visited) or a hint. */
export function Fld({ label, req, hint, error, children }: { label: string; req?: boolean; hint?: string; error?: string; children: ReactNode }) {
  return (
    <label className="mt-3 block text-sm text-muted">
      {label}{req && <Req />}
      {children}
      {error ? <p className="ferr" role="alert">{error}</p> : hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
    </label>
  );
}

/** Username field with a fixed @ in front. */
export function AtInput({ value, onChange, onBlur, placeholder, auto, invalid }: { value: string; onChange: (v: string) => void; onBlur?: () => void; placeholder?: string; auto?: string; invalid?: boolean }) {
  return (
    <span className={`mt-1 flex items-center rounded-xl border-2 bg-panel focus-within:border-brand ${invalid ? "border-[#D92D20]" : "border-line"}`}>
      <span className="pl-3 font-bold text-muted">@</span>
      <input className="min-w-0 flex-1 bg-transparent p-3 !outline-none focus:!outline-none" value={value} maxLength={30} spellCheck={false} autoComplete={auto ?? "off"} placeholder={placeholder} onBlur={onBlur} onChange={(e) => onChange(e.target.value)} />
    </span>
  );
}

/** One-of-a-few choice shown as pills. */
export function ChoicePills({ label, options, value, onChange }: { label: string; options: readonly string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="mt-2 flex flex-wrap gap-2">
      {options.map((g) => (
        <button key={g} type="button" role="radio" aria-checked={value === g} onClick={() => onChange(g)} className={`rounded-full border-2 px-4 py-2 text-sm font-bold transition ${value === g ? "border-brand bg-tint text-brand" : "border-line hover:border-brand"}`}>{g}</button>
      ))}
    </div>
  );
}

/** Live checklist under the password fields. */
export function PasswordRules({ pw, pw2 }: { pw: string; pw2: string }) {
  const rules: [string, boolean][] = [["At least 8 characters", pw.length >= 8], ["Both passwords match", pw.length > 0 && pw === pw2]];
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-bold" aria-label="Password requirements">
      {rules.map(([t, on]) => (
        <li key={t} className={`flex items-center gap-1.5 ${on ? "text-[#1B7F4B]" : "text-muted"}`}>
          <span className={`flex h-4 w-4 items-center justify-center rounded-full ${on ? "bg-[#DDF3E4]" : "bg-tint"}`}>{on ? <Icon name="Check" size={11} /> : <span className="h-1 w-1 rounded-full bg-current" />}</span>{t}
        </li>
      ))}
    </ul>
  );
}

/** Thin completion bar used in the hero and under the mobile header. */
export const Progress = ({ n, of }: { n: number; of: number }) => (
  <div className="h-2 overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,.2)" }}><div className="h-full rounded-full bg-spark transition-[width] duration-300" style={{ width: `${(n / of) * 100}%` }} /></div>
);

/** Result of the live availability check: shown only when the check has an answer. */
export function AvailabilityNote({ state, label }: { state: Availability; label: string }) {
  if (state === "idle") return null;
  if (state === "checking") return <p className="mt-1 text-xs font-bold text-muted" role="status">Checking if {label} is available…</p>;
  return state === "available"
    ? <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[#1B7F4B]" role="status"><Icon name="Check" size={13} />{label} is available</p>
    : <p className="ferr" role="alert">{label} is already taken. Try another.</p>;
}

/** Sign-in password field with "Reset password" on the label line, above the field. */
export function SigninPassword({ value, onChange }: { value?: string; onChange?: (v: string) => void }) {
  return (
    <div className="mt-3">
      <div className="flex items-baseline justify-between gap-3 text-sm text-muted">
        <label htmlFor="signin-pw">Password<Req /></label>
        <Link href="/reset" className="font-extrabold text-brand">Reset password</Link>
      </div>
      <PasswordInput id="signin-pw" auto="current-password" value={value} onChange={onChange} />
    </div>
  );
}
