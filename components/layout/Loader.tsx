"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { subscribeLoader, getLoader } from "@/lib/loader";

/**
 * The Tòrkárà full-screen loader, ported from the original design without changes to its look or timing:
 * wordmark with the bouncing period, message line with three pulsing dots, and a line that grows to full over the
 * loader duration, sized to the wordmark. Messages step one third of the duration apart.
 * It is driven by lib/loader.ts (first load and real operations only).
 */
export function TkLoader() {
  const st = useSyncExternalStore(subscribeLoader, getLoader, () => null);
  const [on, setOn] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [msg, setMsg] = useState("");
  const logo = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const open = !!st;
  const key = st?.id ?? 0;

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
