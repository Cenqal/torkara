"use client";
import { useRef } from "react";

/** Four single-digit boxes (as in the design). Controlled: `value` is the digits typed so far, "" to "1234". */
export function PinBoxes({ id, label, value, onChange, invalid }: { id?: string; label: string; value: string; onChange: (v: string) => void; invalid?: boolean }) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const set = (i: number, d: string) => {
    const a = value.padEnd(4, " ").split("");
    a[i] = d || " ";
    onChange(a.join("").replace(/ +$/, ""));
  };
  return (
    <div className="mt-1 flex gap-2" role="group" aria-label={label}>
      {[0, 1, 2, 3].map((i) => (
        <input key={i} id={i === 0 ? id : undefined} ref={(el) => { refs.current[i] = el; }} className="pin" type="password" inputMode="numeric" autoComplete="off" maxLength={1}
          aria-label={`${label} digit ${i + 1}`} aria-invalid={invalid || undefined}
          value={value[i] && value[i] !== " " ? value[i] : ""}
          onChange={(e) => { const d = e.target.value.replace(/\D/g, "").slice(-1); set(i, d); if (d && i < 3) refs.current[i + 1]?.focus(); }}
          onKeyDown={(e) => { if (e.key === "Backspace" && !(value[i] && value[i] !== " ") && i > 0) refs.current[i - 1]?.focus(); }}
          onPaste={(e) => { const t = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4); if (t) { e.preventDefault(); onChange(t); refs.current[Math.min(t.length, 3)]?.focus(); } }} />
      ))}
    </div>
  );
}
