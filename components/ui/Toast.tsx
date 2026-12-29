"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

/**
 * The one notification component for the whole platform.
 * - Look: white card, coloured left edge and icon, one line of text, close button.
 * - Place: top centre on phones, top right on larger screens, below the header.
 * - Time: 4 seconds (6 for errors). Pausing on hover or focus. At most 3 shown at once.
 * - Wording: short, plain, sentence case, ends with a full stop. Say what happened, not what the system did.
 *   success "Cookie preferences saved." · error "That file is too large. Use a picture under 5 MB." ·
 *   warning "Check the highlighted fields." · info "Copied to your clipboard."
 */
export type ToastKind = "success" | "error" | "warning" | "info";
interface Item { id: number; kind: ToastKind; text: string }
interface Api { success: (t: string) => void; error: (t: string) => void; warning: (t: string) => void; info: (t: string) => void }

const STYLE: Record<ToastKind, { icon: string; color: string; label: string }> = {
  success: { icon: "Check", color: "#12805C", label: "Success" },
  error: { icon: "X", color: "#D92D20", label: "Error" },
  warning: { icon: "Flag", color: "#E0A100", label: "Warning" },
  info: { icon: "Bell", color: "#275EED", label: "Notice" },
};
const MS: Record<ToastKind, number> = { success: 4000, info: 4000, warning: 4000, error: 6000 };
const MAX = 3;

const Ctx = createContext<Api | null>(null);

/** Module-level bridge so non-React code (validation helpers) can raise a toast too. */
let bridge: ((kind: ToastKind, text: string) => void) | null = null;
export function notify(kind: ToastKind, text: string) { bridge?.(kind, text); }

export function useToast(): Api {
  const c = useContext(Ctx);
  if (!c) throw new Error("useToast must be used inside ToastProvider");
  return c;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const seq = useRef(0);
  const push = useCallback((kind: ToastKind, text: string) => {
    setItems((cur) => {
      if (cur.some((x) => x.kind === kind && x.text === text)) return cur;
      return [...cur, { id: ++seq.current, kind, text }].slice(-MAX);
    });
  }, []);
  const drop = useCallback((id: number) => setItems((cur) => cur.filter((x) => x.id !== id)), []);
  useEffect(() => { bridge = push; return () => { bridge = null; }; }, [push]);
  const api = useMemo<Api>(() => ({ success: (t) => push("success", t), error: (t) => push("error", t), warning: (t) => push("warning", t), info: (t) => push("info", t) }), [push]);
  return (
    <Ctx.Provider value={api}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-3 z-[90] flex flex-col items-center gap-2 px-3 sm:items-end sm:px-5" style={{ top: "calc(12px + env(safe-area-inset-top,0px))" }}>
        {items.map((t) => <ToastCard key={t.id} item={t} onDone={drop} />)}
      </div>
    </Ctx.Provider>
  );
}

function ToastCard({ item, onDone }: { item: Item; onDone: (id: number) => void }) {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const h = setTimeout(() => onDone(item.id), MS[item.kind]);
    return () => clearTimeout(h);
  }, [paused, item, onDone]);
  const s = STYLE[item.kind];
  return (
    <div
      role={item.kind === "error" || item.kind === "warning" ? "alert" : "status"}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      className="tk-toast pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-line bg-panel p-3 pr-2 shadow-xl"
      style={{ borderLeft: `5px solid ${s.color}` }}
    >
      <span className="mt-0.5 shrink-0" style={{ color: s.color }}><Icon name={s.icon} size={20} /></span>
      <p className="min-w-0 flex-1 text-sm font-bold text-ink"><span className="sr-only">{s.label}: </span>{item.text}</p>
      <button type="button" aria-label="Dismiss notification" onClick={() => onDone(item.id)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted hover:bg-tint"><Icon name="close" size={16} /></button>
    </div>
  );
}
