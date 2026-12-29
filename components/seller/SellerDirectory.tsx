"use client";
import { useState } from "react";
import type { Seller, SellerKind } from "@/lib/types";
import { GhostSellerCard, SellerCard } from "./SellerCard";

const OPTIONS: [string, string][] = [
  ["all", "All sellers"],
  ["merchant", "Merchants"],
  ["distributor", "Distributors"],
  ["individual", "Individuals"],
];

export function SellerDirectory({ sellers }: { sellers: Seller[] }) {
  const [kind, setKind] = useState<"all" | SellerKind>("all");
  const list = sellers.filter((s) => kind === "all" || s.kind === kind);
  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <div className="pn h-fit">
        <h2 className="font-display font-bold">Filters</h2>
        <label className="mt-3 block text-sm text-muted">
          Seller type
          <select className="fld" value={kind} onChange={(e) => setKind(e.target.value as "all" | SellerKind)}>
            {OPTIONS.map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
        </label>
      </div>
      {list.length === 0 ? (
        <div className="relative">
          <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3" aria-hidden="true">
            {Array.from({ length: 6 }).map((_, i) => (
              <GhostSellerCard key={i} />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
          {list.map((s) => (
            <SellerCard key={s.id} seller={s} />
          ))}
        </div>
      )}
    </div>
  );
}
