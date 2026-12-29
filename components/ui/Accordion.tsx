import type { ReactNode } from "react";
import { Icon } from "./Icon";

/** Question-and-answer list: one card, rows separated by lines, chevron turns down when open. */
export function Accordion({ items, title }: { items: readonly { q: ReactNode; a: ReactNode; id?: string }[]; title?: string }) {
  return (
    <div className="pn">
      {title && <h2 className="font-display font-bold">{title}</h2>}
      <div className={title ? "mt-1" : ""}>
        {items.map((it, i) => (
          <details key={it.id ?? i} className="group border-t border-line first:border-0">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-display font-bold [&::-webkit-details-marker]:hidden">
              {it.q}
              <span className="shrink-0 text-brand transition group-open:rotate-90"><Icon name="chevron-right" size={18} /></span>
            </summary>
            <div className="pb-4 text-[15px] leading-relaxed text-muted">{it.a}</div>
          </details>
        ))}
      </div>
    </div>
  );
}
