"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { AuthFrame } from "./AuthFrame";
import { LEGAL, LEGAL_UPDATED } from "@/lib/content/legal";
import { safeDashboardPath } from "@/lib/auth-flow";

const DOCS = [
  { id: "terms", icon: "book", why: "How the marketplace works" },
  { id: "privacy", icon: "lock", why: "How we look after your data" },
] as const;

function Check({ id, checked, onChange, children }: { id: string; checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <label htmlFor={id} className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-3.5 text-sm font-semibold transition ${checked ? "border-brand bg-tint" : "border-line bg-panel"}`}>
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" style={{ accentColor: "#275EED" }} />
      <span>{children}</span>
    </label>
  );
}

/**
 * "One last step": shown after sign-in or sign-up and before the dashboard. The button stays off until both boxes are ticked.
 * Recording the acceptance, and refusing the dashboard until it exists, is the backend's job (see lib/auth-flow.ts).
 */
export function TermsGate() {
  const router = useRouter();
  const next = safeDashboardPath(useSearchParams().get("next"));
  const [age, setAge] = useState(false);
  const [accept, setAccept] = useState(false);
  const ready = age && accept;
  return (
    <AuthFrame eyebrow="ONE LAST STEP" title="Review the marketplace terms" sub="Read both documents, then accept the Terms to continue."
      asideTitle="One last step before you shop." asideText="Our terms and privacy policy explain how the marketplace works and how we look after your data." pills={["Tòrkárà Shield", "Across Africa"]}
      back={{ href: "/", label: "Home" }}>
      <div className="space-y-3">
        {DOCS.map(({ id, icon, why }) => {
          const d = LEGAL[id];
          if (!d) return null;
          return (
            <details key={id} className="group overflow-hidden rounded-2xl border border-line bg-panel">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-3.5 transition hover:bg-tint">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-tint text-brand"><Icon name={icon} size={22} /></span>
                <span className="min-w-0 flex-1"><b className="block text-[15px]">{d[0]}</b><span className="block text-xs text-muted">{why} · Updated {LEGAL_UPDATED}</span></span>
                <span className="flex shrink-0 items-center gap-1 text-sm font-extrabold text-brand">Read<span className="transition group-open:rotate-180"><Icon name="chevron-down" size={16} /></span></span>
              </summary>
              <div className="max-h-64 overflow-y-auto border-t border-line px-4 py-3 text-sm">
                <p className="mb-2">{d[1]}</p>
                {d[2].map((sec, i) => (
                  <div key={sec[0]}>
                    <h3 className="mt-3 font-display font-extrabold">{i + 1}. {sec[0]}</h3>
                    <ol className="mt-1 space-y-2">
                      {sec[2].map((t, j) => <li key={j} className="flex gap-2"><span className="w-9 shrink-0 font-bold text-muted">{i + 1}.{j + 1}</span><span>{t}</span></li>)}
                    </ol>
                  </div>
                ))}
              </div>
            </details>
          );
        })}
      </div>
      <div className="mt-5 space-y-2">
        <Check id="tg-age" checked={age} onChange={setAge}>I confirm that I am at least 18 years old.</Check>
        <Check id="tg-accept" checked={accept} onChange={setAccept}>I have read and accept the Terms of Use and the Privacy Policy.</Check>
      </div>
      <button type="button" className="btn bs mt-5 w-full" disabled={!ready} onClick={() => router.push(next)}>Accept and continue</button>
      {/* Ends the session once accounts exist. */}
      <button type="button" className="btn bl mt-2 w-full">Sign out</button>
      <p className="mt-4 text-center text-xs text-muted">Your acceptance will be saved with the date, time and version of each document. <Link href="/help" className="font-bold text-brand">Need help?</Link></p>
    </AuthFrame>
  );
}
