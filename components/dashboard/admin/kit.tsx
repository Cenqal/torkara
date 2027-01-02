"use client";
import { PinBoxes } from "@/components/ui/PinBoxes";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ApiError } from "@/lib/admin/api";
import type { ActionResponse, AdminMoney, Iso } from "@/lib/admin/types";
import { formatMoney } from "@/lib/format";
import { Req } from "@/components/ui/Req";
import { useToast } from "@/components/ui/Toast";
import { useStaff } from "../StaffAccess";
import type { StaffAction } from "@/lib/staff-roles";

/* ---------- Display helpers ---------- */
export const humanize = (s: string) => s.replace(/[_-]/g, " ").replace(/^./, (c) => c.toUpperCase());
export const money = (m?: AdminMoney) => (m ? formatMoney(m.amount, m.currency) : "—");
export const fmtDate = (iso?: Iso) => (iso ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso)) : "—");
export const fmtDateTime = (iso?: Iso) => (iso ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(iso)) : "—");
export const StatusChip = ({ value }: { value: string }) => <span className="chip whitespace-nowrap">{humanize(value)}</span>;

/** What a person should read for a failed request. Never shows server internals. */
export function errorText(e: unknown, fallback = "Something went wrong. Try again."): string {
  if (e instanceof ApiError) return e.notConnected ? "This is not available yet. Nothing was changed." : e.message;
  return fallback;
}

/* ---------- Form fields ---------- */
export interface FormField {
  name: string; label: string; type?: "text" | "email" | "number" | "date" | "textarea" | "select" | "password" | "pin";
  options?: readonly (readonly [value: string, label: string])[];
  required?: boolean; min?: number; max?: number; maxLength?: number; placeholder?: string; rows?: number;
  /** Extra rule: return an error message or "". */
  check?: (value: string, all: Record<string, string>) => string;
}
export type Values = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function validate(fields: readonly FormField[], v: Values): Values {
  const e: Values = {};
  for (const f of fields) {
    const x = (v[f.name] ?? "").trim();
    if (!x) { if (f.required) e[f.name] = `Enter ${f.label.toLowerCase()}.`; continue; }
    if (f.type === "email" && !EMAIL.test(x)) e[f.name] = "Enter a valid email address.";
    else if (f.type === "number") {
      const n = Number(x);
      if (!Number.isFinite(n)) e[f.name] = "Enter a number.";
      else if (f.min !== undefined && n < f.min) e[f.name] = `Must be ${f.min} or more.`;
      else if (f.max !== undefined && n > f.max) e[f.name] = `Must be ${f.max} or less.`;
    } else if (f.maxLength && x.length > f.maxLength) e[f.name] = `Use ${f.maxLength} characters or fewer.`;
    else if (f.type === "select" && f.options && !f.options.some((o) => o[0] === x)) e[f.name] = "Choose one of the options.";
    if (!e[f.name] && f.check) { const m = f.check(x, v); if (m) e[f.name] = m; }
  }
  return e;
}

export function FieldControl({ f, value, error, onChange }: { f: FormField; value: string; error?: string; onChange: (v: string) => void }) {
  const id = `af-${f.name}`;
  const common = { id, "aria-invalid": !!error || undefined, "aria-describedby": error ? `${id}-e` : undefined, required: f.required, className: "fld" } as const;
  return (
    <div className="mt-3 text-sm text-muted">
      <label htmlFor={f.type === "pin" ? undefined : id}>{f.label}{f.required && <Req />}</label>
      {f.type === "pin" ? <PinBoxes id={id} label={f.label} value={value} onChange={onChange} invalid={!!error} />
        : f.type === "textarea" ? <textarea {...common} rows={f.rows ?? 4} maxLength={f.maxLength} placeholder={f.placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
        : f.type === "select" ? (
          <select {...common} value={value} onChange={(e) => onChange(e.target.value)}>
            <option value="" disabled>Choose…</option>
            {f.options?.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        ) : <input {...common} type={f.type ?? "text"} inputMode={f.type === "number" ? "decimal" : f.type === "password" && f.maxLength === 4 ? "numeric" : undefined} autoComplete={f.type === "password" ? "off" : undefined} min={f.min} max={f.max} maxLength={f.maxLength} placeholder={f.placeholder} value={value} onChange={(e) => onChange(e.target.value)} />}
      {error && <p id={`${id}-e`} className="ferr" role="alert">{error}</p>}
    </div>
  );
}

/* ---------- Form that talks to a service ---------- */
/**
 * A form wired to a service call. It validates, asks the service, shows loading, then success or the real error.
 * With no backend the service rejects with `not_connected`, and the form says nothing was changed: it never pretends to succeed.
 */
export function AdminForm({
  fields, initial, submitLabel, permission, onSubmit, resetOnSuccess, grid = "sm:grid-cols-2", tone = "spark", small, secondary,
}: {
  fields: readonly FormField[]; initial?: Values; submitLabel: string; permission?: StaffAction;
  onSubmit: (v: Values) => Promise<{ message?: string; outcome?: ActionResponse["outcome"] } | void>;
  resetOnSuccess?: boolean; grid?: string; tone?: "spark" | "outline"; small?: boolean;
  /** A second submit button that validates the same fields and calls its own handler (for example "Save as draft"). */
  secondary?: { label: string; onSubmit: (v: Values) => Promise<{ message?: string; outcome?: ActionResponse["outcome"] } | void> };
}) {
  const { can } = useStaff();
  const toast = useToast();
  const blank = Object.fromEntries(fields.map((f) => [f.name, initial?.[f.name] ?? ""]));
  const [v, setV] = useState<Values>(blank);
  const [err, setErr] = useState<Values>({});
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  // load initial values that arrive later (for example saved settings)
  const sig = JSON.stringify(initial ?? {});
  useEffect(() => { setV(Object.fromEntries(fields.map((f) => [f.name, initial?.[f.name] ?? ""]))); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [sig]);
  if (permission && !can(permission)) return null;
  const run = async (handler: typeof onSubmit) => {
    if (busy) return;
    const ve = validate(fields, v); setErr(ve); setMsg(null);
    if (Object.keys(ve).length) { setMsg({ ok: false, text: "Check the highlighted fields." }); return; }
    setBusy(true);
    try {
      const r = await handler(v);
      const text = (r && r.message) || (r && r.outcome === "awaiting_approval" ? "Recorded. It needs a second approval before it takes effect." : "Saved.");
      setMsg({ ok: true, text }); toast.success(text);
      if (resetOnSuccess) setV(blank);
    } catch (x) {
      if (x instanceof ApiError && x.fields) setErr(x.fields);
      setMsg({ ok: false, text: errorText(x) });
    } finally { setBusy(false); }
  };
  const submit = (e: FormEvent) => { e.preventDefault(); void run(onSubmit); };
  const btn = tone === "outline" ? "bl" : "bs";
  return (
    <form noValidate onSubmit={submit}>
      <div className={`grid gap-x-4 ${grid}`}>{fields.map((f) => <FieldControl key={f.name} f={f} value={v[f.name] ?? ""} error={err[f.name]} onChange={(x) => setV({ ...v, [f.name]: x })} />)}</div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="submit" className={`btn ${btn} ${small ? "sm" : ""}`} disabled={busy}>{busy ? "Working…" : submitLabel}</button>
        {secondary && <button type="button" className={`btn bl ${small ? "sm" : ""}`} disabled={busy} onClick={() => void run(secondary.onSubmit)}>{secondary.label}</button>}
        {msg && <p role={msg.ok ? "status" : "alert"} className={`text-sm ${msg.ok ? "text-ink" : "text-[#D92D20]"}`}>{msg.text}</p>}
      </div>
    </form>
  );
}

/* ---------- Confirmation dialog for record actions ---------- */
export interface ActionDialogProps {
  title: string; text?: string; confirmLabel: string; tone?: "spark" | "danger";
  reason: "required" | "optional" | "none"; fields?: readonly FormField[];
  onClose: () => void; onSubmit: (body: { reason?: string; fields?: Record<string, string | number> }) => Promise<ActionResponse>; onDone: (r: ActionResponse) => void;
}
const MIN_REASON = 10;
export function ActionDialog({ title, text, confirmLabel, tone = "spark", reason, fields = [], onClose, onSubmit, onDone }: ActionDialogProps) {
  const [v, setV] = useState<Values>({});
  const [why, setWhy] = useState("");
  const [err, setErr] = useState<Values>({});
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState("");
  const first = useRef<HTMLDivElement>(null);
  useEffect(() => {
    first.current?.querySelector<HTMLElement>("input,select,textarea,button")?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && !busy && onClose();
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [busy, onClose]);
  const submit = async (e: FormEvent) => {
    e.preventDefault(); if (busy) return;
    const ve = validate(fields, v);
    if (reason === "required" && why.trim().length < MIN_REASON) ve.reason = `Give a reason of at least ${MIN_REASON} characters.`;
    setErr(ve); setFail("");
    if (Object.keys(ve).length) return;
    setBusy(true);
    try {
      const out = Object.fromEntries(fields.filter((f) => (v[f.name] ?? "").trim() !== "").map((f) => [f.name, f.type === "number" ? Number(v[f.name]) : (v[f.name] ?? "").trim()]));
      const r = await onSubmit({ reason: reason === "none" ? undefined : why.trim() || undefined, fields: Object.keys(out).length ? out : undefined });
      onDone(r);
    } catch (x) {
      if (x instanceof ApiError && x.fields) setErr(x.fields);
      setFail(errorText(x));
    } finally { setBusy(false); }
  };
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center" style={{ background: "rgba(11,27,77,.45)" }} onMouseDown={(e) => { if (e.target === e.currentTarget && !busy) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-label={title} className="pn max-h-[90vh] w-full max-w-md overflow-y-auto" ref={first}>
        <form noValidate onSubmit={submit}>
          <h2 className="font-display text-xl font-extrabold">{title}</h2>
          {text && <p className="mt-1 text-sm text-muted">{text}</p>}
          {fields.map((f) => <FieldControl key={f.name} f={f} value={v[f.name] ?? ""} error={err[f.name]} onChange={(x) => setV({ ...v, [f.name]: x })} />)}
          {reason !== "none" && (
            <FieldControl f={{ name: "reason", label: "Reason", type: "textarea", rows: 3, required: reason === "required", maxLength: 500, placeholder: "Recorded in the audit log" }} value={why} error={err.reason} onChange={setWhy} />
          )}
          {fail && <p className="ferr" role="alert">{fail}</p>}
          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button type="button" className="btn bl w-full sm:w-auto" onClick={onClose} disabled={busy}>Cancel</button>
            <button type="submit" className={`btn w-full sm:w-auto ${tone === "danger" ? "bb" : "bs"}`} disabled={busy}>{busy ? "Working…" : confirmLabel}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/** Loading skeleton lines. */
export const Skeleton = ({ rows = 4 }: { rows?: number }) => (
  <div className="space-y-2 py-2" role="status" aria-label="Loading">
    {Array.from({ length: rows }, (_, i) => <div key={i} className="h-9 animate-pulse rounded-xl bg-tint" />)}
  </div>
);
export const ErrorBlock = ({ text, onRetry }: { text: string; onRetry: () => void }) => (
  <div className="py-8 text-center" role="alert"><p className="text-sm font-bold">{text}</p><button type="button" className="btn bl sm mt-3" onClick={onRetry}>Try again</button></div>
);
