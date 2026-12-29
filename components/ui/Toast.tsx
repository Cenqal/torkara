"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

/**
 * The one notification component for the whole platform.
 * - Look (as in the original design): navy pill with white text; orange pill for errors and warnings. One short line, tap to dismiss.
 * - Place: top centre on phones, top right on larger screens.
 * - Time: 2.8 seconds (4 for errors and warnings). At most 3 shown at once.
 * - Wording: short, plain, sentence case, ends with a full stop. Say what happened, not what the system did.
 *   success "Saved." · error "Picture is over 5 MB." · warning "Check the highlighted fields." · info "Copied."
 */
export type ToastKind = "success" | "error" | "warning" | "info";
interface Item { id: number; kind: ToastKind; text: string }
interface Api { success: (t: string) => void; error: (t: string) => void; warning: (t: string) => void; info: (t: string) => void }

const MS: Record<ToastKind, number> = { success: 2800, info: 2800, warning: 4000, error: 4000 };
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
  useEffect(() => {
    const h = setTimeout(() => onDone(item.id), MS[item.kind]);
    return () => clearTimeout(h);
  }, [item, onDone]);
  const bad = item.kind === "error" || item.kind === "warning";
  return (
    <div role={bad ? "alert" : "status"} onClick={() => onDone(item.id)}
      className={`tk-toast pointer-events-auto max-w-sm cursor-pointer rounded-xl px-5 py-3 text-sm font-bold shadow-xl ${bad ? "bg-spark text-[#1A1208]" : "bg-navy text-white"}`}>
      {item.text}
    </div>
  );
}
