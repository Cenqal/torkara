"use client";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { AdminForm, errorText, type FormField } from "../admin/kit";
import { accountService, uploadService } from "@/lib/account/services";
import { SYSTEMS, VEHICLE_TYPES } from "@/lib/content/categories";
import { NG_STATES } from "@/lib/content/ng-states";
import { VEHICLES } from "@/lib/content/vehicles";
import type { DashRole } from "../nav";

const TYPES = ["image/jpeg", "image/png", "image/webp"];

/**
 * Five picture slots. A file shows as added ONLY after the server confirms the upload (POST /me/uploads).
 * If the service is not available the slot says so and stays empty. The server re-checks the real file type and size.
 */
export function UploadImageGrid({ purpose = "product", onChange }: { purpose?: "product"; onChange: (refs: string[]) => void }) {
  const [slots, setSlots] = useState<({ reference: string; name: string } | null)[]>([null, null, null, null, null]);
  const [busy, setBusy] = useState<number | null>(null);
  const [err, setErr] = useState("");
  const set = (next: typeof slots) => { setSlots(next); onChange(next.filter((s): s is { reference: string; name: string } => !!s).map((s) => s.reference)); };
  const pick = async (i: number, f: File | undefined) => {
    if (!f) return;
    if (!TYPES.includes(f.type)) return setErr("Use a JPG, PNG or WebP picture.");
    if (f.size > 5 * 1024 * 1024) return setErr("Picture is over 5 MB.");
    setErr(""); setBusy(i);
    try { const r = await uploadService.upload(f, purpose); set(slots.map((x, j) => (j === i ? { reference: r.reference, name: r.name } : x))); }
    catch (e) { setErr(errorText(e, "The picture was not uploaded.")); }
    setBusy(null);
  };
  return (
    <div className="mt-3">
      <p className="text-sm text-muted">Product pictures · 4:3, 1200 × 900 px recommended. JPG, PNG or WebP, up to 5 MB each.</p>
      <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {slots.map((n, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border-2 border-dashed border-brand/40">
            <label className="block cursor-pointer">
              <div className="flex items-center justify-center bg-tint text-brand" style={{ aspectRatio: "4 / 3" }}>
                {busy === i ? <span className="text-xs font-bold">Uploading…</span> : n ? <span className="truncate px-2 text-xs font-bold">{n.name}</span> : <Icon name="plus" size={22} />}
              </div>
              <input type="file" accept={TYPES.join(",")} className="sr-only" disabled={busy !== null} aria-label={`${n ? "Change" : "Add"} picture ${i + 1}`} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; void pick(i, f); }} />
            </label>
            <div className="flex items-center justify-between px-2 py-1.5 text-xs">
              <span className="font-bold">{i ? `Extra ${i}` : "Main"}</span>
              {n && <button type="button" className="font-bold text-spark" onClick={() => set(slots.map((x, j) => (j === i ? null : x)))}>Remove</button>}
            </div>
          </div>
        ))}
      </div>
      {err && <p className="ferr" role="alert">{err}</p>}
    </div>
  );
}

const num = (label: string, name: string, extra: Partial<FormField> = {}): FormField => ({ name, label, type: "number", min: 0, ...extra });

/**
 * One product form for all three accounts. Individual: a listing sent for review (always make-offer). Merchant: inventory product.
 * Distributor: catalogue product with a minimum order quantity. Prices and stock are sent as entered; the server decides fees,
 * approval and whether the listing goes live. Creates POST /me/products.
 */
export function ProductForm({ role, onSaved }: { role: DashRole; onSaved?: (reference: string) => void }) {
  const ind = role === "buyer", dist = role === "distributor";
  const [type, setType] = useState("");
  const [make, setMake] = useState("");
  const images = useRef<string[]>([]);
  const makes = Object.keys(VEHICLES[type] ?? {}).sort((a, b) => a.localeCompare(b));
  const models = make ? VEHICLES[type]?.[make] ?? [] : [];
  const years = Array.from({ length: 36 }, (_, i) => String(new Date().getFullYear() + 1 - i));
  const fields: FormField[] = [
    { name: "title", label: ind ? "Part name" : "Product title", required: true, maxLength: 120 },
    ...(ind ? [] : [{ name: "partNumber", label: "Part number", maxLength: 60 } as FormField]),
    { name: "sku", label: "SKU (optional)", maxLength: 40 },
    { name: "vehicleType", label: "Vehicle type", type: "select", required: true, options: Object.entries(VEHICLE_TYPES) as [string, string][] },
    { name: "category", label: "System category", type: "select", required: true, options: SYSTEMS.map((s) => [s, s] as const) },
    { name: "fitMake", label: "Fits: make", type: "select", required: true, options: makes.map((m) => [m, m] as const) },
    { name: "fitModel", label: "Fits: model", type: "select", required: true, options: models.map((m) => [m, m] as const) },
    { name: "fitYearFrom", label: "Fits: from year", type: "select", required: true, options: years.map((y) => [y, y] as const) },
    { name: "fitYearTo", label: "Fits: to year (optional)", type: "select", options: years.map((y) => [y, y] as const), check: (v, a) => (v && a.fitYearFrom && Number(v) < Number(a.fitYearFrom) ? "Must not be before the from year." : "") },
    { name: "condition", label: "Condition", type: "select", required: true, options: [["New", "New"], ["Tokunbo (Used)", "Tokunbo (Used)"]] },
    ...(ind ? [{ name: "description", label: "Description", type: "textarea", required: true, rows: 3, maxLength: 1000 } as FormField, { name: "state", label: "State where the part is", type: "select", required: true, options: NG_STATES.map((s) => [s, s] as const) } as FormField, { name: "city", label: "City", required: true } as FormField] : []),
    num("Weight (kg)", "weightKg", { required: true, min: 0.01 }), num("Length (cm)", "lengthCm", { required: true, min: 1 }), num("Width (cm)", "widthCm", { required: true, min: 1 }), num("Height (cm)", "heightCm", { required: true, min: 1 }),
    num("Units in one package", "unitsPerPackage", { min: 1, placeholder: "1" }),
    ...(ind ? [] : [{ name: "sellingMode", label: "How do you want to sell this?", type: "select", required: true, options: [["fixed", "Normal product: fixed price"], ["offer", "Negotiation: buyers send their price"]] } as FormField]),
    num(dist ? "Unit price (NGN)" : ind ? "Asking price (NGN)" : "Price (NGN)", "price", { required: true, min: 1 }),
    ...(ind ? [] : [num("Stock", "stock", { required: true, min: 0 }), num("Low stock alert level (optional)", "lowStockThreshold", { min: 0, placeholder: "Platform default" })]),
    ...(dist ? [num("Minimum order quantity", "moq", { required: true, min: 1 }), num("Bulk tier: from quantity (optional)", "tierQty", { min: 2 }), num("Bulk tier: unit price (optional)", "tierPrice", { min: 1, check: (v, a) => (a.tierQty && !v ? "Enter the tier unit price." : "") })] : []),
  ];
  const body = (v: Record<string, string>, submitForReview: boolean) => {
    if (images.current.length === 0) throw new Error("Add at least one picture of the part.");
    const n = (k: string) => (v[k] ? Number(v[k]) : undefined);
    return {
      title: v.title, partNumber: v.partNumber || undefined, sku: v.sku || undefined, vehicleType: v.vehicleType, category: v.category,
      fits: [{ make: v.fitMake, model: v.fitModel, yearFrom: Number(v.fitYearFrom), yearTo: n("fitYearTo") }], condition: v.condition,
      description: v.description || undefined, location: ind ? { state: v.state, city: v.city } : undefined,
      shipment: { weightKg: n("weightKg"), lengthCm: n("lengthCm"), widthCm: n("widthCm"), heightCm: n("heightCm"), unitsPerPackage: n("unitsPerPackage") ?? 1 },
      sellingMode: ind ? "offer" : v.sellingMode, price: n("price"), stock: ind ? 1 : n("stock"), lowStockThreshold: ind ? undefined : n("lowStockThreshold"), moq: n("moq"),
      bulkTiers: v.tierQty ? [{ minQuantity: n("tierQty"), unitPrice: n("tierPrice") }] : undefined,
      imageReferences: images.current, submitForReview,
    };
  };
  const save = (review: boolean) => async (v: Record<string, string>) => {
    const r = await accountService("products").create(body(v, review));
    onSaved?.(r.reference);
    return { message: review ? "Sent for review." : "Draft saved." };
  };
  return (
    <div onChange={(e) => {
      const t = e.target as unknown as HTMLSelectElement;
      if (t.id === "af-vehicleType") { setType(t.value); setMake(""); } else if (t.id === "af-fitMake") setMake(t.value);
    }}>
      <UploadImageGrid onChange={(r) => { images.current = r; }} />
      <AdminForm fields={fields} grid="sm:grid-cols-2" submitLabel={ind ? "Submit for review" : "Publish listing"} onSubmit={save(true)}
        secondary={ind ? undefined : { label: "Save as draft", onSubmit: save(false) }} />
    </div>
  );
}
