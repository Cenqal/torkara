"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { AuthFrame } from "./AuthFrame";
import { Section } from "./formkit";
import { LEGAL, LEGAL_UPDATED } from "@/lib/content/legal";
import { safeDashboardPath } from "@/lib/auth-flow";

type Doc = "terms" | "privacy";
const DOCS: { id: Doc; title: string; icon: "book" | "lock" }[] = [
  { id: "terms", title: "Terms of Use", icon: "book" },
  { id: "privacy", title: "Privacy Policy", icon: "lock" },
];

function Check({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: string }) {
  return (
    <label className={`mt-4 flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-3 text-sm font-semibold transition ${checked ? "border-brand bg-tint" : "border-line bg-panel"}`}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" style={{ accentColor: "#275EED" }} />
      <span>{children}</span>
    </label>
  );
}

/**
 * "One last step": one form with every confirmation visible together: 18 or older, the Terms of Use and the Privacy
 * Policy. Continue is enabled only when all three are ticked. Recording the acceptance, and refusing the dashboard
 * until it exists, is the backend's job (see lib/auth-flow.ts).
 */
export function TermsGate() {
  const router = useRouter();
  const next = safeDashboardPath(useSearchParams().get("next"));
  const [age, setAge] = useState(false);
  const [legal, setLegal] = useState(false);
  const all = age && legal;
  return (
    <AuthFrame deskHeading={false} eyebrow="ONE LAST STEP" title="Review and accept" sub="Review the marketplace terms before you continue."
      asideTitle="One last step before you shop." asideText="Our terms and privacy policy explain how the marketplace works and how we look after your data." pills={["Tòrkárà Shield", "Across Africa"]}
      back={{ href: "/", label: "Home" }}>
      <form noValidate onSubmit={(e) => { e.preventDefault(); if (all) router.push(next); }}>
        <p className="font-display text-xs font-bold tracking-widest text-spark">ONE LAST STEP</p>
        <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">Review and accept</h2>
        <div className="mb-5" />
        <Section title="Documents">
          <div className="mt-4 space-y-3">
            {DOCS.map((x) => {
              const d = LEGAL[x.id];
              if (!d) return null;
              return (
                <details key={x.id} className="group overflow-hidden rounded-2xl border border-line bg-panel">
                  <summary className="flex cursor-pointer list-none items-center gap-3 p-3 transition hover:bg-tint">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-tint text-brand"><Icon name={x.icon} size={20} /></span>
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
              );
            })}
          </div>
        </Section>
        <Section title="Your confirmation">
          <Check checked={age} onChange={setAge}>I confirm that I am at least 18 years old.</Check>
          <Check checked={legal} onChange={setLegal}>I have read and accept the Terms of Use and Privacy Policy.</Check>
        </Section>
        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-end">
          <button type="submit" className="btn bs w-full lg:w-auto" disabled={!all}>Accept and continue</button>
        </div>
        {/* Ends the session once accounts exist. */}
        <button type="button" className="btn bl mt-3 w-full lg:hidden">Sign out</button>
        <button type="button" className="mt-4 hidden text-sm font-bold text-brand lg:block">Sign out</button>
      </form>
    </AuthFrame>
  );
}
