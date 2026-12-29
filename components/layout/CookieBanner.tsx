"use client";

import Link from "next/link";
import { notify } from "@/components/ui/Toast";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/Icon";
import { COOKIE_TYPES } from "@/lib/content/site";
import { LEGAL_UPDATED } from "@/lib/content/legal";

type Choices = { p: boolean; a: boolean; m: boolean };
type Stored = { p: 0 | 1; a: 0 | 1; m: 0 | 1; at: string; v: string };
const KEY = "tk-cookie-consent";
const EVENT = "tk-cookie-consent-change";

function read(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Opens the preferences panel from anywhere (for example the footer's Cookie settings button). */
export function openCookiePreferences() {
  window.dispatchEvent(new CustomEvent("tk-cookie-open"));
}

export function CookieBanner() {
  const stored = useSyncExternalStore(subscribe, read, () => "pending");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Choices>({ p: false, a: false, m: false });
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);
  useEffect(() => {
    const onOpen = () => {
      const cur = read();
      if (cur) {
        try {
          const s = JSON.parse(cur) as Stored;
          setDraft({ p: !!s.p, a: !!s.a, m: !!s.m });
        } catch {
          /* ignore */
        }
      }
      setOpen(true);
    };
    window.addEventListener("tk-cookie-open", onOpen);
    return () => window.removeEventListener("tk-cookie-open", onOpen);
  }, []);

  const save = useCallback((c: Choices) => {
    notify("success", "Cookie preferences saved.");
    const v: Stored = { p: c.p ? 1 : 0, a: c.a ? 1 : 0, m: c.m ? 1 : 0, at: new Date().toISOString(), v: LEGAL_UPDATED };
    try {
      window.localStorage.setItem(KEY, JSON.stringify(v));
    } catch {
      /* storage unavailable: the choice applies for this visit only */
    }
    window.dispatchEvent(new Event(EVENT));
    setOpen(false);
  }, []);

  if (!ready || stored === "pending") return null;
  if (stored && !open) return null;

  if (open) {
    return (
      <div role="dialog" aria-label="Cookie preferences" className="cookie ckx ckgrow fixed inset-x-1 bottom-1 z-50 max-h-[88vh] overflow-y-auto overscroll-contain rounded-[24px] sm:inset-x-auto sm:left-1/2 sm:w-[min(740px,calc(100%-16px))] sm:-translate-x-1/2 lg:left-auto lg:right-4 lg:w-[600px] lg:translate-x-0">
        <div className="rounded-[24px] border border-line bg-white p-5 text-ink shadow-[0_20px_50px_-10px_rgba(11,27,77,.35)] ring-1 ring-[#0B1B4D]/5">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand text-white">
              <Icon name="shield" size={22} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-[17px] font-extrabold leading-tight">Cookie preferences</h2>
              <p className="mt-1 text-sm leading-snug text-muted">
                Choose which optional cookies you allow. You can change this at any time from Cookie settings in the footer.{" "}
                <Link className="font-extrabold text-brand" href="/legal/cookies">Cookie Policy</Link>
              </p>
            </div>
            <button type="button" className="btn bl sm shrink-0" onClick={() => setOpen(false)} aria-label="Close cookie preferences">
              {stored ? "Close" : "Back"}
            </button>
          </div>
          <ul className="ckl mt-3 divide-y divide-line">
            {COOKIE_TYPES.map(([k, title, text]) => {
              const on = k === "e" || draft[k as keyof Choices];
              return (
                <li key={k} className="flex items-start justify-between gap-4 py-3">
                  <span className="min-w-0">
                    <b className="block">{title}</b>
                    <span className="block text-sm text-muted">{text}</span>
                  </span>
                  {k === "e" ? (
                    <span className="chip shrink-0">Always on</span>
                  ) : (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={on}
                      aria-label={`${title} cookies`}
                      onClick={() => setDraft((d) => ({ ...d, [k]: !d[k as keyof Choices] }))}
                      className={`relative mt-0.5 h-7 w-12 shrink-0 rounded-full transition ${on ? "bg-brand" : "bg-[#CBD3E6]"}`}
                    >
                      <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <button className="btn bl" onClick={() => save({ p: false, a: false, m: false })}>Reject all</button>
            <button className="btn bb" onClick={() => save(draft)}>Save my choices</button>
            <button className="btn bs" onClick={() => save({ p: true, a: true, m: true })}>Accept all</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div role="dialog" aria-label="Cookie choices" className="cookie fixed bottom-6 left-1/2 z-50 hidden w-[min(740px,calc(100%-16px))] -translate-x-1/2 sm:block lg:left-auto lg:right-4 lg:w-[600px] lg:translate-x-0">
        <div className="rounded-[22px] border border-line bg-white p-5 text-ink shadow-[0_20px_50px_-10px_rgba(11,27,77,.35)] ring-1 ring-[#0B1B4D]/5">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand text-white">
              <Icon name="shield" size={22} />
            </span>
            <p className="min-w-0 flex-1 text-sm leading-snug text-muted">
              <b className="font-display text-[15px] font-extrabold text-ink">Cookies, your call.</b> Essential cookies keep Tòrkárà working. Optional ones remember your preferences, measure usage and tailor offers, and stay off until you say so.{" "}
              <Link className="font-extrabold text-brand" href="/legal/cookies">Cookie Policy</Link>
            </p>
          </div>
          <div className="mt-4 flex items-center justify-end gap-2">
            <button className="mr-auto rounded-full px-3 py-2 text-sm font-extrabold text-brand transition hover:bg-brand/10" onClick={openCookiePreferences}>Preferences</button>
            <button className="btn bl" onClick={() => save({ p: false, a: false, m: false })}>Reject all</button>
            <button className="btn bs" onClick={() => save({ p: true, a: true, m: true })}>Accept all</button>
          </div>
        </div>
      </div>
      <div role="dialog" aria-label="Cookie choices" className="cookie fixed inset-x-1 bottom-1 z-50 sm:hidden">
        <div className="rounded-[28px] border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-12px_rgba(11,27,77,.35)] ring-1 ring-[#0B1B4D]/5 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand text-white">
              <Icon name="shield" size={20} />
            </span>
            <div>
              <p className="font-display text-[17px] font-extrabold leading-tight">Cookies, your call</p>
              <p className="text-xs font-bold text-muted">Nothing optional runs until you say so</p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            We use essential cookies to keep Tòrkárà working. Optional ones remember your preferences, show how the site is used and tailor offers.{" "}
            <Link className="font-extrabold text-brand" href="/legal/cookies">Cookie Policy</Link>
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button className="btn bl" onClick={() => save({ p: false, a: false, m: false })}>Reject all</button>
            <button className="btn bs" onClick={() => save({ p: true, a: true, m: true })}>Accept all</button>
          </div>
          <button className="mt-2 w-full rounded-full py-2.5 text-sm font-extrabold text-brand transition hover:bg-brand/10" onClick={openCookiePreferences}>Choose preferences</button>
        </div>
      </div>
    </>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={openCookiePreferences}>
      Cookie settings
    </button>
  );
}
