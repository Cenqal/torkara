"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { AuthFrame } from "./AuthFrame";
import { Section } from "./formkit";
import { LEGAL, LEGAL_UPDATED } from "@/lib/content/legal";
import { safeDashboardPath } from "@/lib/auth-flow";

const STEPS = [
  { id: "age", q: "Are you at least 18 years old?", h: "You must be 18 or older to use Tòrkárà." },
  { id: "terms", q: "Do you accept the Terms of Use?", h: "" },
  { id: "privacy", q: "Do you accept the Privacy Policy?", h: "" },
] as const;

const BAR = (n: number, of: number) => <div className="mt-2 h-2 overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,.2)" }}><div className="h-full rounded-full bg-spark" style={{ width: `${(n / of) * 100}%` }} /></div>;

/**
 * "One last step", one question at a time like sign-up and sign-in: confirm you are 18 or older, accept the Terms of Use, then the Privacy Policy,
 * then continue to the dashboard. Recording the acceptance, and refusing the dashboard until it exists, is the
 * backend's job (see lib/auth-flow.ts).
 */
export function TermsGate() {
  const router = useRouter();
  const next = safeDashboardPath(useSearchParams().get("next"));
  const [i, setI] = useState(0);
  const [ok, setOk] = useState<Record<string, boolean>>({});
  const step = STEPS[i]!;
  const d = step.id === "age" ? undefined : LEGAL[step.id];
  const last = i === STEPS.length - 1;
  const n = STEPS.length;
  const go = (k: number) => { setI(i + k); window.scrollTo({ top: 0 }); document.querySelector("main")?.parentElement?.scrollTo({ top: 0 }); };
  return (
    <AuthFrame deskHeading={false} eyebrow="ONE LAST STEP" title={`Question ${i + 1} of ${n}`} sub="Review the marketplace terms before you continue."
      asideTitle="One last step before you shop." asideText="Our terms and privacy policy explain how the marketplace works and how we look after your data." pills={["Tòrkárà Shield", "Across Africa"]}
      asideExtra={<div className="mt-8 max-w-sm"><p className="text-sm font-bold">Question {i + 1} of {n}</p>{BAR(i + 1, n)}</div>}
      headerExtra={<div className="mt-4">{BAR(i + 1, n)}</div>}
      back={{ href: "/", label: "Home" }}>
      <form onSubmit={(e) => { e.preventDefault(); if (!ok[step.id]) return; if (last) router.push(next); else go(1); }}>
        <p className="font-display text-xs font-bold tracking-widest text-spark">ONE LAST STEP · {i + 1} OF {n}</p>
        <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">{step.q}</h2>
        {step.h ? <p className="mb-5 mt-2 text-muted">{step.h}</p> : <div className="mb-5" />}
        <Section title={step.id === "age" ? "Your confirmation" : "Document"}>
        {d && (
          <details key={step.id} className="group overflow-hidden rounded-2xl border border-line bg-panel">
            <summary className="flex cursor-pointer list-none items-center gap-3 p-3 transition hover:bg-tint">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-tint text-brand"><Icon name={step.id === "privacy" ? "lock" : "book"} size={20} /></span>
              <span className="min-w-0 flex-1"><b className="block text-[15px]">{d[0]}</b><span className="block text-xs text-muted">Updated {LEGAL_UPDATED}</span></span>
              <span className="flex shrink-0 items-center gap-1 text-sm font-extrabold text-brand">Read<span className="transition group-open:rotate-180"><Icon name="chevron-down" size={16} /></span></span>
            </summary>
            <div className="max-h-[34vh] overflow-y-auto border-t border-line px-4 py-3 text-sm" tabIndex={0} aria-label={`${d[0]} text`}>
              <p className="mb-2">{d[1]}</p>
              {d[2].map((sec, k) => (
                <div key={sec[0]}>
                  <h3 className="mt-3 font-display font-extrabold">{k + 1}. {sec[0]}</h3>
                  <ol className="mt-1 space-y-2">
                    {sec[2].map((t, j) => <li key={j} className="flex gap-2"><span className="w-9 shrink-0 font-bold text-muted">{k + 1}.{j + 1}</span><span>{t}</span></li>)}
                  </ol>
                </div>
              ))}
            </div>
          </details>
        )}
        <label className={`mt-4 flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-3 text-sm font-semibold transition ${ok[step.id] ? "border-brand bg-tint" : "border-line bg-panel"}`}>
          <input type="checkbox" checked={!!ok[step.id]} onChange={(e) => setOk({ ...ok, [step.id]: e.target.checked })} className="mt-0.5 h-5 w-5 shrink-0" style={{ accentColor: "#275EED" }} />
          <span>{step.id === "age" ? "I confirm that I am at least 18 years old." : `I have read and accept the ${d?.[0] ?? "document"}.`}</span>
        </label>
        </Section>
        <div className="mt-6 flex items-center justify-between gap-3">
          {i > 0 ? <button type="button" className="btn bl" onClick={() => go(-1)}><Icon name="arrow-left" size={16} />Back</button> : <span />}
          <button type="submit" className="btn bs" disabled={!ok[step.id]}>{last ? "Accept and continue" : "Continue"}</button>
        </div>
        {/* Ends the session once accounts exist. */}
        <button type="button" className="mt-4 text-sm font-bold text-brand">Sign out</button>
      </form>
    </AuthFrame>
  );
}
