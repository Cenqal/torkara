"use client";
import { useState } from "react";
import type { ListingMode } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";
import { PendingButton } from "@/components/ui/primitives";

function ShieldNote({ children }: { children: string }) {
  return (
    <p className="flex items-start gap-2.5 rounded-xl bg-tint p-3 text-[13px] leading-snug">
      <span className="mt-px shrink-0 text-brand">
        <Icon name="shield" size={20} />
      </span>
      <span>{children}</span>
    </p>
  );
}

const EXPIRY = [
  ["24h", "24 hours"],
  ["48h", "48 hours"],
  ["72h", "3 days"],
  ["7d", "7 days"],
] as const;

/** Buy / offer / bulk panel. Quantity and offer form are interactive UI; submitting needs the backend, so those buttons are pending. */
export function ProductBuyPanel({ mode, productName, minOrder }: { mode: ListingMode; productName?: string; minOrder?: number }) {
  const [qty, setQty] = useState(1);
  const [open, setOpen] = useState(false);
  const [exp, setExp] = useState<string>("24h");

  if (mode === "offer") {
    return (
      <div className="space-y-3">
        <p className="text-sm text-muted">Open to offers. Name your price and the seller can accept, decline or counter.</p>
        <button type="button" className="btn bs w-full" onClick={() => setOpen(true)}>
          Make an offer
        </button>
        <PendingButton tone="outline" className="w-full">
          Message seller
        </PendingButton>
        <ShieldNote>Payment protected by Tòrkárà Shield.</ShieldNote>
        {open && (
          <div className="fixed inset-0 z-[60] flex items-end justify-center bg-navy/60 p-3 sm:items-center" onClick={() => setOpen(false)} role="presentation">
            <div role="dialog" aria-modal="true" aria-label="Make an offer" className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[24px] bg-panel p-6 text-ink shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-extrabold">Name your price</h2>
                  <p className="text-sm text-muted">{productName ?? "Product name"}</p>
                </div>
                <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line hover:bg-tint">
                  <Icon name="close" size={18} />
                </button>
              </div>
              <label className="mt-4 block text-sm text-muted">
                Your offer
                <input type="number" inputMode="numeric" min={0} className="fld" />
              </label>
              <fieldset className="mt-4">
                <legend className="text-sm font-bold">Offer expires after</legend>
                <div role="radiogroup" aria-label="Offer expires after" className="mt-2 grid grid-cols-2 gap-2">
                  {EXPIRY.map(([k, l]) => (
                    <button
                      key={k}
                      type="button"
                      role="radio"
                      aria-checked={exp === k}
                      onClick={() => setExp(k)}
                      className={`flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-2.5 text-sm font-bold transition ${exp === k ? "border-brand bg-tint text-brand" : "border-line bg-panel hover:border-brand"}`}
                    >
                      <Icon name={exp === k ? "check" : "clock"} size={15} />
                      {l}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted">If the seller has not replied by then, the offer closes on its own.</p>
              </fieldset>
              <PendingButton className="mt-4 w-full">Send offer</PendingButton>
              <p className="mt-4 flex items-center gap-1.5 rounded-xl bg-tint p-3 text-xs text-muted">
                <Icon name="shield" size={14} />
                Once agreed, your payment is protected by Tòrkárà Shield.
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (mode === "bulk") {
    return (
      <div className="space-y-3">
        <p className="text-sm text-muted">Chat directly with the distributor for quantity pricing.</p>
        <label className="block text-sm text-muted">
          {`How many do you need?${minOrder ? ` (min ${minOrder})` : ""}`}
          <input type="number" inputMode="numeric" min={minOrder ?? 1} defaultValue={minOrder ?? 1} className="fld" />
        </label>
        <PendingButton className="w-full">Chat with distributor</PendingButton>
        <p className="text-xs text-muted">Opens in Messages in your dashboard, where you can chat and track the quote.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted">Quantity</span>
        <button type="button" className="btn bl sm" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>
          <Icon name="minus" size={16} />
        </button>
        <b className="w-8 text-center">{qty}</b>
        <button type="button" className="btn bl sm" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)}>
          <Icon name="plus" size={16} />
        </button>
      </div>
      <div className="flex items-center gap-2.5">
        <PendingButton className="flex-1">Add to cart</PendingButton>
        <PendingButton tone="outline" className="!px-3.5" title="Available when accounts are connected">
          <Icon name="heart" size={18} />
        </PendingButton>
      </div>
      <ShieldNote>You pay from your Tòrkárà Wallet with your PIN at checkout. Tòrkárà Shield protects the payment for 5 days after delivery.</ShieldNote>
    </div>
  );
}
