"use client";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

/** Password input with a show/hide eye button. Use inside a label or with its own `id`. */
export function PasswordInput({ id, name, placeholder, auto, required = true, className = "", value, onChange }: { id?: string; name?: string; placeholder?: string; auto?: string; required?: boolean; className?: string; value?: string; onChange?: (v: string) => void }) {
  const [show, setShow] = useState(false);
  return (
    <span className="relative mt-1 block">
      <input id={id} name={name} className={`fld !mt-0 !pr-12 ${className}`} type={show ? "text" : "password"} placeholder={placeholder} autoComplete={auto} value={value} onChange={onChange ? (e) => onChange(e.target.value) : undefined} required={required} aria-required={required || undefined} />
      <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}
        className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:text-brand">
        <Icon name={show ? "eye-off" : "eye"} size={20} />
      </button>
    </span>
  );
}
