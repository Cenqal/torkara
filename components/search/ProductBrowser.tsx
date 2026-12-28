"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SYSTEMS, VEHICLE_TYPES } from "@/lib/content/categories";
import type { Product, SellerKind } from "@/lib/types";

interface Filters {
  kind: "all" | "individual" | "merchant" | "distributor";
  cat: string;
  mode: string;
  vt: string;
  cond: string;
  brand: string;
  stock: "all" | "in";
  min: string;
  max: string;
  sort: "best" | "low" | "high";
}
const INITIAL: Filters = { kind: "all", cat: "all", mode: "all", vt: "all", cond: "all", brand: "all", stock: "all", min: "", max: "", sort: "best" };
const KIND_CHIPS: Array<[Filters["kind"], string]> = [["all", "All sellers"], ["individual", "Individuals"], ["merchant", "Merchants"], ["distributor", "Distributors"]];

function Select({ label, value, options, onChange }: { label: string; value: string; options: Array<[string, string]>; onChange: (v: string) => void }) {
  return (
    <label className="mt-3 block text-sm text-muted">
      {label}
      <select className="fld" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, t]) => (
          <option key={v} value={v}>{t}</option>
        ))}
      </select>
    </label>
  );
}

/**
 * Filter bar + results grid shared by search, category, flash sales, offers, bulk and store pages.
 * `hide` removes filters that make no sense on a given page.
 */
export function ProductBrowser({
  products,
  sellerKinds = {},
  hide = [],
  showCategory = false,
}: {
  products: Product[];
  sellerKinds?: Record<string, SellerKind>;
  hide?: Array<"mode" | "kind">;
  showCategory?: boolean;
}) {
  const [f, setF] = useState<Filters>(INITIAL);
  const [open, setOpen] = useState(false);
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => setF((p) => ({ ...p, [k]: v }));

  const brands = useMemo(() => [...new Set(products.map((p) => p.brand).filter((b): b is string => !!b))].sort(), [products]);
  const active = (["mode", "kind", "cat", "cond", "brand", "vt", "min", "max"] as const).filter((k) => f[k] && f[k] !== "all").length + (f.stock === "in" ? 1 : 0);

  const list = useMemo(() => {
    const lo = f.min === "" ? null : Number(f.min);
    const hi = f.max === "" ? null : Number(f.max);
    let out = products.filter(
      (p) =>
        (f.mode === "all" || p.mode === f.mode) &&
        (f.kind === "all" || sellerKinds[p.sellerId] === f.kind) &&
        (f.cat === "all" || p.category === f.cat) &&
        (f.cond === "all" || p.condition === f.cond) &&
        (f.brand === "all" || p.brand === f.brand) &&
        (f.vt === "all" || !p.vehicleType || VEHICLE_TYPES[p.vehicleType] === f.vt) &&
        (lo === null || Number.isNaN(lo) || p.price >= lo) &&
        (hi === null || Number.isNaN(hi) || p.price <= hi) &&
        (f.stock !== "in" || p.stock === undefined || p.stock > 0),
    );
    if (f.sort === "low") out = [...out].sort((a, b) => a.price - b.price);
    if (f.sort === "high") out = [...out].sort((a, b) => b.price - a.price);
    return out;
  }, [products, f, sellerKinds]);

  return (
    <div className="grid gap-6">
      <div className="min-w-0">
        <div className="hrow -mx-1 mb-4 flex items-center gap-2 overflow-x-auto px-1 pb-1" style={{ scrollbarWidth: "none" }}>
          <button type="button" className="btn bl sm inline-flex shrink-0 items-center gap-2 whitespace-nowrap" aria-expanded={open} onClick={() => setOpen(true)}>
            <Icon name="settings" size={16} />
            Filters{active ? ` (${active})` : ""}
          </button>
          {!hide.includes("kind") &&
            KIND_CHIPS.map(([v, l]) => (
              <button key={v} type="button" aria-pressed={f.kind === v} onClick={() => set("kind", v)} className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold ${f.kind === v ? "bg-brand text-white" : "border border-line bg-panel"}`}>
                {l}
              </button>
            ))}
        </div>
        <p className="mb-4 text-sm text-muted" aria-live="polite">
          {list.length} {list.length === 1 ? "part" : "parts"}
          {active ? ` (filtered from ${products.length})` : ""}
        </p>
        {list.length ? (
          <ProductGrid products={list} />
        ) : products.length === 0 ? (
          <div className="pn py-12 text-center">
            <b>No parts listed yet.</b>
            <p className="mt-1 text-sm text-muted">Parts appear here as soon as sellers list them.</p>
          </div>
        ) : (
          <div className="pn py-12 text-center">
            <b>No parts match these filters.</b>
            <p className="mt-1 text-sm text-muted">Try fewer filters or a wider price range.</p>
            <button type="button" className="btn bs mt-4" onClick={() => setF(INITIAL)}>Reset filters</button>
          </div>
        )}
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-navy/60 p-3 sm:items-center" role="presentation" onClick={() => setOpen(false)}>
          <div role="dialog" aria-modal="true" aria-label="Filters" className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[24px] bg-panel p-5 text-left text-ink shadow-2xl sm:p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-extrabold">Filters</h2>
              <button type="button" aria-label="Close filters" onClick={() => setOpen(false)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line hover:bg-tint">
                <Icon name="close" size={18} />
              </button>
            </div>
            {showCategory && <Select label="Category" value={f.cat} onChange={(v) => set("cat", v)} options={[["all", "All categories"], ...SYSTEMS.map((c): [string, string] => [c, c])]} />}
            {!hide.includes("mode") && <Select label="Selling mode" value={f.mode} onChange={(v) => set("mode", v)} options={[["all", "All selling modes"], ["fixed", "Fixed price"], ["offer", "Open to offers"], ["bulk", "Bulk only"]]} />}
            <Select label="Vehicle type" value={f.vt} onChange={(v) => set("vt", v)} options={[["all", "All vehicle types"], ...Object.values(VEHICLE_TYPES).map((v): [string, string] => [v, v])]} />
            <Select label="Condition" value={f.cond} onChange={(v) => set("cond", v)} options={[["all", "Any condition"], ["New", "New"], ["Tokunbo (Used)", "Tokunbo (Used)"]]} />
            {brands.length > 1 && <Select label="Brand" value={f.brand} onChange={(v) => set("brand", v)} options={[["all", "All brands"], ...brands.map((b): [string, string] => [b, b])]} />}
            <Select label="Availability" value={f.stock} onChange={(v) => set("stock", v as Filters["stock"])} options={[["all", "Any availability"], ["in", "In stock only"]]} />
            <fieldset className="mt-3">
              <legend className="text-sm text-muted">Price (NGN)</legend>
              <div className="mt-1 grid grid-cols-2 gap-2">
                <input className="fld !mt-0" type="number" min={0} inputMode="numeric" placeholder="Min" aria-label="Minimum price" value={f.min} onChange={(e) => set("min", e.target.value)} />
                <input className="fld !mt-0" type="number" min={0} inputMode="numeric" placeholder="Max" aria-label="Maximum price" value={f.max} onChange={(e) => set("max", e.target.value)} />
              </div>
            </fieldset>
            <Select label="Sort by" value={f.sort} onChange={(v) => set("sort", v as Filters["sort"])} options={[["best", "Best match"], ["low", "Price: low to high"], ["high", "Price: high to low"]]} />
            <div className="mt-5 flex gap-2">
              <button type="button" className="btn bl flex-1" onClick={() => setF(INITIAL)}>Reset</button>
              <button type="button" className="btn bs flex-1" onClick={() => setOpen(false)}>Show {list.length} {list.length === 1 ? "part" : "parts"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
