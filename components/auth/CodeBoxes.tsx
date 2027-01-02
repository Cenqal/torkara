"use client";
import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";

/** Six one-digit boxes for an emailed or authenticator code, with auto-advance, arrow keys, backspace and paste. */
export function CodeBoxes({ value, onChange, label }: { value: string[]; onChange: (v: string[]) => void; label: string }) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const put = (from: number, digits: string) => {
    const next = [...value];
    for (let k = 0; k < digits.length && from + k < 6; k++) next[from + k] = digits.charAt(k);
    onChange(next);
    refs.current[Math.min(from + digits.length, 5)]?.focus();
  };
  const key = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowLeft" && i > 0) { e.preventDefault(); refs.current[i - 1]?.focus(); }
    else if (e.key === "ArrowRight" && i < 5) { e.preventDefault(); refs.current[i + 1]?.focus(); }
    else if (e.key === "Backspace" && !value[i] && i > 0) { e.preventDefault(); const next = [...value]; next[i - 1] = ""; onChange(next); refs.current[i - 1]?.focus(); }
  };
  const paste = (i: number, e: ClipboardEvent<HTMLInputElement>) => {
    const digits = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!digits) return;
    e.preventDefault();
    put(i, digits);
  };
  return (
    <div className="mt-2 grid grid-cols-6 gap-2" role="group" aria-label={label}>
      {value.map((d, i) => (
        <input key={i} ref={(el) => { refs.current[i] = el; }} className="fld !mt-0 aspect-square !px-0 text-center font-display text-xl font-extrabold"
          type="text" inputMode="numeric" pattern="[0-9]" maxLength={1} autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${i + 1} of 6`} value={d}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, "");
            if (!digits) { const next = [...value]; next[i] = ""; onChange(next); return; }
            put(i, digits);
          }}
          onKeyDown={(e) => key(i, e)} onPaste={(e) => paste(i, e)}
        />
      ))}
    </div>
  );
}

export const emptyCode = (): string[] => Array(6).fill("");
export const codeOf = (c: string[]) => c.join("");
export const codeComplete = (c: string[]) => c.every((d) => /^\d$/.test(d));
