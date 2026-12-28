import type { Product } from "@/lib/types";
import { GhostProductCard, ProductCard } from "./ProductCard";
import { cx } from "@/lib/cx";

/** Homepage rail limits: [mobile, tablet, desktop, wide, ultra-wide]. Extras are hidden with CSS so the grid follows the viewport. */
export type RailLimits = readonly [number, number, number, number, number];

export function ProductRail({ products, limits, emptyText }: { products: Product[]; limits: RailLimits; emptyText: string }) {
  const [m, t, d, w, u] = limits;
  const cls = (i: number) => cx("hgi", i >= m && "x-m", i >= t && "x-t", i >= d && "x-d", i >= w && "x-w");
  if (products.length === 0) {
    return (
      <div className="relative">
        <div className="hg" aria-hidden="true">
          {Array.from({ length: u }).map((_, i) => (
            <div key={i} className={cls(i)}>
              <GhostProductCard />
            </div>
          ))}
        </div>
        <p className="absolute inset-x-0 top-1/3 mx-auto w-fit max-w-[90%] rounded-full bg-panel px-5 py-2.5 text-center text-sm font-bold text-muted shadow-md ring-1 ring-line">{emptyText}</p>
      </div>
    );
  }
  return (
    <div className="hg">
      {products.slice(0, u).map((p, i) => (
        <div key={p.id} className={cls(i)}>
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid-c">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
