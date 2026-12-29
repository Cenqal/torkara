"use client";
import { useState } from "react";
import { PageHead, Panel } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";

const FORMAT = /^TKR-ORD-\d{4}-\d{6}$/;

/** Order tracking by reference. The reference is checked for format here; the lookup itself needs the order service. */
export function TrackLookup({ initial = "" }: { initial?: string }) {
  const [q, setQ] = useState(initial);
  const [err, setErr] = useState("");
  const [searched, setSearched] = useState(FORMAT.test(initial.trim().toUpperCase()) ? initial.trim().toUpperCase() : "");
  const go = () => {
    const n = q.trim().toUpperCase();
    setErr("");
    if (!n) return setErr("Enter your order number.");
    if (!FORMAT.test(n)) return setErr("That doesn’t look like a Tòrkárà order number. Order numbers look like TKR-ORD-2026-000001.");
    setQ(n);
    setSearched(n);
  };
  return (
    <>
      <PageHead eyebrow="TRACKING" title="Track Your Order" sub="Enter your Tòrkárà order number to check the progress of your delivery." icon="truck" />
      <div className="grid items-start gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-24">
          <form className="pn" onSubmit={(e) => { e.preventDefault(); go(); }}>
            <label htmlFor="tkq" className="block font-display font-bold">Order number</label>
            <div className="relative mt-3">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand"><Icon name="package" size={18} /></span>
              <input id="tkq" className="fld !mt-0 !pl-11 font-bold" autoComplete="off" placeholder="e.g. TKR-ORD-2026-000001" value={q} onChange={(e) => setQ(e.target.value)} aria-invalid={!!err} />
            </div>
            {err && <p role="alert" className="mt-3 rounded-xl bg-[#FFE3D2] px-4 py-2 text-sm font-bold">{err}</p>}
            <button type="submit" className="btn bs mt-3 w-full">Track Order</button>
            <p className="mt-3 text-xs text-muted">No account needed. You can share the number with whoever is receiving the parcel.</p>
          </form>
        </aside>
        <div className="min-w-0">
          {searched ? (
            <Panel className="flex min-h-[26rem] flex-col items-center justify-center !p-8 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-tint text-brand"><Icon name="search" size={28} /></div>
              <h2 className="font-display text-xl font-extrabold">We couldn’t find order {searched}</h2>
              <p className="mt-2 max-w-sm text-sm text-muted">Check the order number in your confirmation message, or ask the person who placed the order. It looks like TKR-ORD-2026-000001. A very new order may take a few minutes to appear.</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <button type="button" className="btn bs sm" onClick={() => { setQ(""); setSearched(""); }}>Try another number</button>
                <a className="btn bl sm" href="/contact">Contact support</a>
              </div>
            </Panel>
          ) : (
            <Panel className="flex min-h-[26rem] flex-col items-center justify-center !p-8 text-center">
              <svg viewBox="0 0 360 120" className="w-full max-w-sm text-brand" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="38" y="58" width="46" height="36" rx="6" fill="#E6ECFD" /><path d="M32 60l14-24h30l14 24z" fill="#FFFFFF" /><rect x="298" y="52" width="42" height="42" rx="6" fill="#E6ECFD" /><path d="M290 54l29-20 29 20" /><path d="M92 90C140 90 150 40 190 40s60 50 100 50" strokeDasharray="3 9" /><g transform="translate(168 18)"><rect x="0" y="6" width="28" height="20" rx="3" fill="#F17730" stroke="none" /><path d="M28 12h10l6 7v7H28z" fill="#275EED" stroke="none" /><circle cx="10" cy="29" r="4" fill="#0B1B4D" stroke="none" /><circle cx="36" cy="29" r="4" fill="#0B1B4D" stroke="none" /></g></svg>
              <h2 className="mt-6 font-display text-xl font-extrabold">Your delivery progress shows here</h2>
              <p className="mt-2 max-w-sm text-sm text-muted">Enter an order number on the left. If your order has parts from different merchants, you will see each shipment on its own.</p>
            </Panel>
          )}
        </div>
      </div>
    </>
  );
}
