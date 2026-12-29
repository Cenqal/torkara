"use client";
import { useState, type ReactNode } from "react";

/** In-page filter tabs on a single scrolling line. `children` receives the active key. */
export function FilterTabs({ tabs, children, label = "Filter" }: { tabs: readonly (readonly [key: string, label: string])[]; children: (active: string) => ReactNode; label?: string }) {
  const [active, setActive] = useState(tabs[0]?.[0] ?? "");
  return (
    <>
      <div className="hrow mb-4 flex gap-2" role="group" aria-label={label}>
        {tabs.map(([k, l]) => (
          <button key={k} type="button" aria-pressed={active === k} onClick={() => setActive(k)} className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-bold ${active === k ? "bg-navy text-white" : "bg-tint text-brand"}`}>
            {l}
          </button>
        ))}
      </div>
      {children(active)}
    </>
  );
}
