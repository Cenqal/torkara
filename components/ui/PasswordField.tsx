"use client";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

/** Password input with a show/hide eye button. Use inside a label or with its own `id`. */
export function PasswordInput({ id, name, placeholder, auto, required = true, minLength, className = "", value, onChange }: { id?: string; name?: string; placeholder?: string; auto?: string; required?: boolean; minLength?: number; className?: string; value?: string; onChange?: (v: string) => void }) {
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  /** Switch type without losing focus, the keyboard or the caret position (and without triggering the field's blur check). */
  const toggle = () => {
    const el = ref.current;
    const pos = el ? [el.selectionStart, el.selectionEnd] as const : null;
    setShow((v) => !v);
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus({ preventScroll: true });
      if (pos && pos[0] !== null && pos[1] !== null) { try { el.setSelectionRange(pos[0], pos[1]); } catch { /* ignore */ } }
    });
  };
  return (
    <span className="relative mt-1 block">
      <input ref={ref} id={id} name={name} className={`fld !mt-0 !pr-12 ${className}`} type={show ? "text" : "password"} placeholder={placeholder} autoComplete={auto} minLength={minLength} value={value} onChange={onChange ? (e) => onChange(e.target.value) : undefined} required={required} aria-required={required || undefined} />
      <button type="button" onPointerDown={(e) => e.preventDefault()} onMouseDown={(e) => e.preventDefault()} onClick={toggle} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}
        className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:text-brand">
        <Icon name={show ? "eye-off" : "eye"} size={20} />
      </button>
    </span>
  );
}
