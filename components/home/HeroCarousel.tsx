"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

interface Slide {
  bg: string;
  fg: string;
  accent: string;
  accentFg?: string;
  tag: string;
  heading: string;
  text: string;
  icon: string;
  chips: Array<[string, string]>;
  primary: { label: string; href: string; tone: "bs" | "bb" };
  secondary?: { label: string; href: string };
}

const SLIDES: Slide[] = [
  { bg: "linear-gradient(120deg,#0B1B4D 10%,#275EED)", fg: "#fff", accent: "#FF8A3D", tag: "FLASH SALES", heading: "Limited-time prices on in-stock parts", text: "Sellers cut prices on parts they have ready to ship. Shop before the timer ends.", icon: "brake", chips: [["Limited time", "top:34px;right:-4px"], ["In stock", "bottom:44px;left:-10px"]], primary: { label: "Shop the sales", href: "/flash", tone: "bs" }, secondary: { label: "Browse brakes", href: "/cat/Braking" } },
  { bg: "linear-gradient(120deg,#07123A 10%,#14307A)", fg: "#fff", accent: "#fff", accentFg: "#275EED", tag: "TÒRKÁRÀ SHIELD", heading: "Buy with confidence. Pay with protection.", text: "Payment is protected by Tòrkárà Shield until delivery is confirmed and the five-day period ends.", icon: "shield", chips: [["Payment protected", "top:40px;left:-14px"], ["Released on delivery", "bottom:40px;right:-8px"]], primary: { label: "How Shield works", href: "/legal/buyer-protection", tone: "bs" } },
  { bg: "linear-gradient(120deg,#FDEBDD 10%,#FFC9A0)", fg: "#0B1B4D", accent: "#0B1B4D", accentFg: "#fff", tag: "NEGOTIABLE PARTS", heading: "Name your price. Sellers accept or counter.", text: "Offer a price on negotiable parts and choose how long your offer stays open.", icon: "tag", chips: [["Your offer", "top:36px;right:-10px"], ["Seller counter", "bottom:42px;left:-14px"]], primary: { label: "Start offering", href: "/offers", tone: "bb" } },
  { bg: "linear-gradient(120deg,#E6ECFD 10%,#BFD0FB)", fg: "#0B1B4D", accent: "#275EED", accentFg: "#fff", tag: "COMPARE SELLERS", heading: "Same part, different sellers. Find the best offer.", text: "Prices, condition, stock, delivery and ratings side by side.", icon: "scale", chips: [["Best price", "top:36px;left:-10px"], ["Fastest delivery", "bottom:44px;right:-10px"]], primary: { label: "Compare sellers", href: "/compare", tone: "bb" } },
  { bg: "linear-gradient(120deg,#FFF7DC 10%,#F7D26A)", fg: "#0B1B4D", accent: "#0B1B4D", accentFg: "#FFD25A", tag: "WORKSHOPS AND FLEETS", heading: "Bulk quotes from verified distributors", text: "Chat for tier pricing on brake pads, filters, tyres and more.", icon: "truck", chips: [["Minimum order", "top:38px;right:-8px"], ["Tier pricing", "bottom:44px;left:-12px"]], primary: { label: "Request quotes", href: "/bulk", tone: "bb" } },
];

function cssFrom(str: string): React.CSSProperties {
  const o: Record<string, string> = {};
  str.split(";").forEach((p) => {
    const [k, v] = p.split(":");
    if (k && v) o[k.trim()] = v.trim();
  });
  return o as React.CSSProperties;
}

const CTL = "flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-lg transition hover:scale-105";

export function HeroCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const hover = useRef(false);
  const touchX = useRef<number | null>(null);
  const n = SLIDES.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      if (!hover.current && !document.hidden) setI((k) => (k + 1) % n);
    }, 6000);
    return () => clearInterval(id);
  }, [paused, n]);

  return (
    <>
      <h1 className="sr-only">Tòrkárà, genuine spare parts from verified sellers</h1>
      <section
        className="relative overflow-hidden"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured offers"
        onMouseEnter={() => (hover.current = true)}
        onMouseLeave={() => (hover.current = false)}
        onFocus={() => (hover.current = true)}
        onBlur={() => (hover.current = false)}
        onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 45) go(i + (dx < 0 ? 1 : -1));
        }}
      >
        <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
          {SLIDES.map((s, k) => (
            <div
              key={s.tag}
              className="relative flex min-h-[520px] w-full shrink-0 items-center overflow-hidden pb-24 pt-10 sm:min-h-[540px] md:pb-20 lg:min-h-[600px]"
              style={{ background: s.bg, color: s.fg }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${k + 1}`}
              aria-hidden={k === i ? "false" : "true"}
              inert={k !== i}
            >
              <span className="pointer-events-none absolute -bottom-8 -right-4 lg:hidden" style={{ color: s.fg, opacity: 0.1 }} aria-hidden="true"><Icon name={s.icon} size={200} /></span>
              <span className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full" style={{ background: s.fg, opacity: 0.05 }} aria-hidden="true" />
              <div className="relative z-10 mx-auto grid w-full max-w-[105rem] items-center gap-8 px-4 sm:px-8 lg:grid-cols-[1.15fr_.85fr]">
                <div className="flex min-w-0 max-w-xl flex-col">
                  <div className="flex h-7 items-center">
                    <span className="inline-block rounded-full px-3 py-1 text-[11px] font-extrabold leading-none tracking-wide" style={{ background: s.accent, color: s.accentFg ?? "#1A1208" }}>{s.tag}</span>
                  </div>
                  <h2 className="mb-3 mt-3 min-h-[6.5rem] font-display text-[2rem] font-extrabold leading-[1.08] sm:min-h-[9.75rem] sm:text-5xl 2xl:min-h-[12.2rem] 2xl:text-6xl">{s.heading}</h2>
                  <p className="mb-5 min-h-[3rem] max-w-md text-base sm:min-h-[3.5rem] sm:text-lg" style={{ opacity: 0.85 }}>{s.text}</p>
                  <div className="flex flex-wrap items-start gap-3">
                    <Link href={s.primary.href} className={`btn ${s.primary.tone} go`}>{s.primary.label}</Link>
                    {s.secondary && <Link href={s.secondary.href} className="btn" style={{ background: "rgba(255,255,255,.14)", color: "#fff" }}>{s.secondary.label}</Link>}
                  </div>
                </div>
                <div className="relative mx-auto hidden h-[390px] w-[390px] lg:block" aria-hidden="true">
                  <span className="absolute inset-0 rounded-full" style={{ background: s.fg, opacity: 0.07 }} />
                  <span className="absolute inset-9 rounded-full" style={{ background: s.fg, opacity: 0.09 }} />
                  <span className="absolute inset-[74px] flex items-center justify-center rounded-full shadow-2xl" style={{ background: s.accent, color: s.accentFg ?? "#1A1208" }}><Icon name={s.icon} size={118} /></span>
                  {s.chips.map(([t, pos]) => (
                    <span key={t} className="absolute rounded-2xl bg-white px-4 py-2.5 font-display text-sm font-extrabold text-navy shadow-xl" style={cssFrom(pos)}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 z-20">
          <div className="mx-auto flex max-w-[105rem] items-center justify-between gap-3 px-4 pb-5 sm:px-8 md:pb-7">
            <div className="flex items-center rounded-full bg-white px-2 py-1 shadow-lg" role="group" aria-label="Choose slide">
              {SLIDES.map((s, k) => (
                <button key={s.tag} type="button" onClick={() => go(k)} className="p-1.5" aria-label={`Go to slide ${k + 1}`} aria-current={k === i ? "true" : "false"}>
                  <span className={`block h-2.5 rounded-full transition-all ${k === i ? "w-7 bg-brand" : "w-2.5 bg-line"}`} />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className={CTL} onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}><Icon name={paused ? "play" : "pause"} size={18} /></button>
              <button type="button" className={CTL} onClick={() => go(i - 1)} aria-label="Previous slide"><Icon name="chevron-left" size={20} /></button>
              <button type="button" className={CTL} onClick={() => go(i + 1)} aria-label="Next slide"><Icon name="chevron-right" size={20} /></button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
