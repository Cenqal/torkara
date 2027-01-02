import Link from "next/link";
import type { ReactNode } from "react";
import { Req } from "@/components/ui/Req";
import { Icon } from "@/components/ui/Icon";
import { PendingButton } from "@/components/ui/primitives";
import { cx } from "@/lib/cx";

/** Page title used at the top of every dashboard page. */
export function DashTitle({ children, actions, sub }: { children: ReactNode; actions?: ReactNode; sub?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0 flex-1 basis-[19rem]">
        <h1 className="font-display text-3xl font-extrabold">{children}</h1>
        {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2 max-sm:w-full">{actions}</div>}
    </div>
  );
}

export function Card({ title, children, className, right }: { title?: string; children: ReactNode; className?: string; right?: ReactNode }) {
  return (
    <div className={cx("pn", className)}>
      {(title || right) && (
        <div className="mb-3 flex items-center justify-between gap-3">
          {title && <h2 className="font-display font-bold">{title}</h2>}
          {right}
        </div>
      )}
      {children}
    </div>
  );
}

/** Empty placeholder shown inside a card, table or list when there is no data yet. */
export function EmptyBlock({ icon = "package", title, text, cta }: { icon?: string; title: string; text?: string; cta?: ReactNode }) {
  return (
    <div className="mx-auto max-w-sm py-8 text-center">
      <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-tint text-brand"><Icon name={icon} size={26} /></div>
      <p className="font-display text-lg font-extrabold">{title}</p>
      {text && <p className="mt-1 text-sm text-muted">{text}</p>}
      {cta && <div className="mt-4 flex flex-wrap justify-center gap-2">{cta}</div>}
    </div>
  );
}

/** A table with its real column headings and an empty state; rows arrive from the backend later. */
export function DataTable<R = never>({
  columns,
  rows = [],
  render,
  empty,
  min = 480,
}: {
  columns: readonly string[];
  rows?: readonly R[];
  render?: (row: R, i: number) => ReactNode;
  empty: { icon?: string; title: string; text?: string; cta?: ReactNode };
  min?: number;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="dt w-full text-sm" style={{ minWidth: min }}>
        <thead>
          <tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr>
        </thead>
        {rows.length > 0 && render && <tbody>{rows.map((r, i) => render(r, i))}</tbody>}
      </table>
      {rows.length === 0 && <EmptyBlock {...empty} />}
    </div>
  );
}

/** Figure tile (count or amount). Shows an em dash until a value exists. */
export function Stat({ label, value, icon, hint }: { label: string; value?: string; icon?: string; hint?: string }) {
  return (
    <div className="pn !p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm text-muted">{label}</span>
        {icon && <span className="text-brand"><Icon name={icon} size={18} /></span>}
      </div>
      <p className="mt-1 font-display text-2xl font-extrabold">{value ?? "—"}</p>
      {hint && <p className="mt-0.5 text-xs text-muted">{hint}</p>}
    </div>
  );
}
export function StatGrid({ children, cols = 4 }: { children: ReactNode; cols?: 2 | 3 | 4 }) {
  const c = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return <div className={`grid gap-4 ${c}`}>{children}</div>;
}

/** Chart panel with axes and no data. */
export function ChartFrame({ title, text = "No data yet", height = 180 }: { title: string; text?: string; height?: number }) {
  return (
    <Card title={title}>
      <div className="relative" style={{ height }}>
        <div className="absolute inset-0 flex flex-col justify-between" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => <div key={i} className="border-t border-dashed border-line" />)}
        </div>
        <p className="absolute inset-0 flex items-center justify-center text-sm font-bold text-muted">{text}</p>
      </div>
    </Card>
  );
}

/** Row of tab links that stays on one horizontally scrolling line. */
export function SubTabs({ tabs, active }: { tabs: readonly (readonly [href: string, label: string])[]; active: string }) {
  return (
    <div className="hrow mb-5 flex gap-2" role="tablist">
      {tabs.map(([h, l]) => (
        <Link key={h} href={h} role="tab" aria-selected={h === active} className={cx("whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold", h === active ? "bg-navy text-white" : "bg-tint text-brand")}>{l}</Link>
      ))}
    </div>
  );
}

/** Non-navigating filter pills (visual only until data exists). */
export function FilterPills({ options, active }: { options: readonly string[]; active?: string }) {
  return (
    <div className="hrow mb-4 flex gap-2">
      {options.map((o) => (
        <span key={o} className={cx("whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-bold", o === (active ?? options[0]) ? "bg-navy text-white" : "bg-tint text-brand")}>{o}</span>
      ))}
    </div>
  );
}

/* ---- Form fields ---- */
export function Field({ label, type = "text", placeholder, hint, disabled, name, required }: { label: string; type?: string; placeholder?: string; hint?: string; disabled?: boolean; name?: string; required?: boolean }) {
  return (
    <label className="mt-3 block text-sm text-muted">
      {label}{required && <Req />}
      <input className="fld" type={type} placeholder={placeholder} disabled={disabled} name={name} required={required} />
      {hint && <span className="mt-1 block text-xs">{hint}</span>}
    </label>
  );
}
export function SelectField({ label, options, disabled, required, name }: { label: string; options: readonly string[]; disabled?: boolean; required?: boolean; name?: string }) {
  return (
    <label className="mt-3 block text-sm text-muted">
      {label}{required && <Req />}
      <select className="fld" name={name} disabled={disabled} required={required} defaultValue={required ? "" : undefined}>
        {required && <option value="" disabled>Choose…</option>}
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}
export function AreaField({ label, rows = 4, placeholder, required }: { label: string; rows?: number; placeholder?: string; required?: boolean }) {
  return (
    <label className="mt-3 block text-sm text-muted">
      {label}{required && <Req />}
      <textarea rows={rows} className="fld" placeholder={placeholder} required={required} />
    </label>
  );
}
export function ToggleRow({ title, text }: { title: string; text?: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-line py-3 first:border-0">
      <span className="min-w-0"><b className="block text-sm">{title}</b>{text && <span className="text-xs text-muted">{text}</span>}</span>
      <span role="switch" aria-checked="false" aria-label={title} className="relative h-6 w-11 shrink-0 rounded-full bg-line"><span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow" /></span>
    </div>
  );
}
export function UploadBox({ label, hint }: { label: string; hint?: string }) {
  return (
    <div className="mt-3 text-sm text-muted">
      <p>{label}</p>
      <div className="mt-2 flex flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-line p-6 text-center">
        <span className="text-brand"><Icon name="upload" size={22} /></span>
        <span className="text-sm font-bold text-ink">Upload</span>
        {hint && <span className="text-xs">{hint}</span>}
      </div>
    </div>
  );
}
export function Actions({ children }: { children: ReactNode }) {
  return <div className="mt-5 flex flex-wrap gap-3">{children}</div>;
}
export { PendingButton };
