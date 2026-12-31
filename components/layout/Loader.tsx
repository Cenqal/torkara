"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { subscribeLoader, getLoader, hideLoader, startNavigationLoader } from "@/lib/loader";

/**
 * The Tòrkárà full-screen loader, ported from the original design without changes to its look or timing:
 * wordmark with the bouncing period, message line with three pulsing dots, and a line that grows to full over the
 * loader duration, sized to the wordmark. Messages step one third of the duration apart.
 * It is driven by lib/loader.ts (first load and real operations only).
 */
export function TkLoader() {
  const st = useSyncExternalStore(subscribeLoader, getLoader, () => null);
  // The loader belongs to the page's first paint: it is in the server-rendered HTML, already visible, so the page is
  // never seen before it. `booting` stays true until hydration has finished and lib/loader.ts has taken over
  // (SplashLoader calls firstLoad as soon as the app is interactive). Client-side navigation never sets it again.
  const [booting, setBooting] = useState(true);
  const [on, setOn] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [msg, setMsg] = useState("Checking your terms, please wait a moment");
  const logo = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const open = !!st || booting;
  const key = st?.id ?? 1;

  useEffect(() => { if (st) setBooting(false); }, [st]);

  // a product opened from a card: hide once the new page is showing (after at least half the loader duration)
  useEffect(() => {
    const s = getLoader();
    if (!s?.nav) return;
    const t = setTimeout(hideLoader, Math.max(0, s.at + s.ms * 0.5 - Date.now()));
    return () => clearTimeout(t);
  }, [path]);

  // important actions marked in the page with data-tkload="message" (for example a product card)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[data-tkload]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || new URL(a.href, location.href).pathname === location.pathname) return;
      startNavigationLoader(a.dataset.tkload || "Loading");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // keep the element until the 200 ms fade-out has finished
  useEffect(() => {
    if (open) { setMounted(true); return; }
    setOn(false);
    const t = setTimeout(() => setMounted(false), 200);
    return () => clearTimeout(t);
  }, [open, key]);

  // message steps and fade-in
  useEffect(() => {
    if (!st) return;
    const steps = st.steps;
    const say = (t: string) => setMsg(t + (t.length < 20 ? ", please wait a moment" : ", please wait"));
    say(steps[0] ?? "");
    const third = Math.round(st.ms * 0.33);
    const timers: ReturnType<typeof setTimeout>[] = [];
    if (steps[1]) timers.push(setTimeout(() => { say(steps[1]!); if (steps[2]) timers.push(setTimeout(() => say(steps[2]!), third)); }, third));
    const raf = requestAnimationFrame(() => setOn(true));
    return () => { timers.forEach(clearTimeout); cancelAnimationFrame(raf); };
  }, [st]);

  // size the line to the wordmark's ink width, as the original does
  useEffect(() => {
    if (!mounted) return;
    const fit = () => {
      const lg = logo.current, br = bar.current;
      if (!lg || !br) return;
      const W = lg.getBoundingClientRect().width;
      let bl = 0, ir = W;
      try {
        const cs = getComputedStyle(lg), cx = document.createElement("canvas").getContext("2d");
        if (cx) {
          cx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
          if ("letterSpacing" in cx) (cx as unknown as { letterSpacing: string }).letterSpacing = cs.letterSpacing;
          const m = cx.measureText("T\u00f2rk\u00e1r\u00e0");
          bl = (Math.max(0, -cx.measureText("T").actualBoundingBoxLeft) || 0) + 4;
          ir = m.actualBoundingBoxRight || ir;
        }
      } catch { /* keep defaults */ }
      const w = Math.max(20, ir - bl);
      br.style.width = w + "px";
      br.style.transform = `translateX(${bl - (W - w) / 2}px)`;
    };
    fit();
    const raf = requestAnimationFrame(fit);
    void document.fonts?.ready.then(fit);
    return () => cancelAnimationFrame(raf);
  }, [mounted, key]);

  if (!mounted) return null;
  return (
    <div id="tkload" className={on ? "on" : ""} role="status" aria-live="polite">
      <div className="tk-logo" ref={logo} aria-hidden="true">Tòrkárà<span className="tk-dot" /></div>
      <div className="tk-msg" aria-hidden="true"><span className="tk-t">{msg}</span><i>.</i><i>.</i><i>.</i></div>
      <div className="tk-bar" ref={bar} aria-hidden="true"><span key={key} style={{ ["--tkms" as string]: `${st?.ms ?? 1200}ms` }} /></div>
      <span className="sr-only">{(st?.steps[st.steps.length - 1] ?? "Loading")}</span>
    </div>
  );
}
