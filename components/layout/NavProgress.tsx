"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** The thin Tòrkárà progress bar along the top edge on every page change after the first load, as in the original design. */
export function NavProgress() {
  const path = usePathname();
  const el = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const e = el.current;
    if (!e || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.classList.remove("on");
    void e.offsetWidth;
    e.classList.add("on");
    const t = setTimeout(() => e.classList.remove("on"), 600);
    return () => clearTimeout(t);
  }, [path]);
  return <div id="tkprog" ref={el} aria-hidden="true"><span /></div>;
}
