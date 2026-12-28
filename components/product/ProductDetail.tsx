import Link from "next/link";
import type { ReactNode } from "react";
import type { Product, Seller, Review } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";
import { ImageFrame, PendingButton, VerifiedTick, Chip } from "@/components/ui/primitives";
import { formatMoney } from "@/lib/format";
import { ProductBuyPanel } from "./ProductBuyPanel";
import { ProductGrid } from "./ProductGrid";
import { GhostProductCard } from "./ProductCard";

const PHOTO_LABELS = ["Main picture", "Side view", "Back view", "Close-up detail", "Packaging"];
const NOTE = "Not provided";

function Section({ id, title, children }: { id?: string; title?: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-line px-5 py-6 first:border-t-0 sm:px-6">
      {title && <h2 className="mb-3 font-display text-lg font-extrabold">{title}</h2>}
      {children}
    </section>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="grid sm:grid-cols-2 sm:gap-x-12">
      {rows.map(([a, b]) => (
        <div key={a} className="flex items-baseline justify-between gap-6 border-t border-line py-3 first:border-t-0 sm:[&:nth-child(2)]:border-t-0">
          <dt className="shrink-0 text-sm text-muted">{a}</dt>
          <dd className="min-w-0 text-right font-bold">{b}</dd>
        </div>
      ))}
    </dl>
  );
}

function Option({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-line p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-brand">
        <Icon name={icon} size={20} />
      </span>
      <span className="min-w-0">
        <b className="block font-display">{title}</b>
        <span className="mt-0.5 block text-sm text-muted">{text}</span>
      </span>
    </div>
  );
}

/**
 * The full product page. `product` is null while no listing exists: every area stays on the page as an empty,
 * correctly laid-out slot so the design can be reviewed and the backend can fill it later.
 */
export function ProductDetail({
  product: p,
  seller,
  reviews = [],
  related = [],
}: {
  product: Product | null;
  seller: Seller | null;
  reviews?: Review[];
  related?: Product[];
}) {
  const mode = p?.mode ?? "fixed";
  const priceLabel = mode === "offer" ? "Asking price" : mode === "bulk" ? "From" : "Price";
  const dash = "—";
  return (
    <div className="space-y-8 pb-24 lg:pb-0">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm font-bold">
        <Link href="/search" className="inline-flex items-center gap-1.5 text-brand">
          <Icon name="arrow-left" size={16} />
          Back to results
        </Link>
        <span className="text-muted" aria-hidden="true">
          <Icon name="chevron-right" size={14} />
        </span>
        {p ? (
          <Link href={`/cat/${encodeURIComponent(p.category)}`} className="text-muted hover:text-brand">
            {p.category}
          </Link>
        ) : (
          <span className="text-muted">Category</span>
        )}
        <span className="text-muted" aria-hidden="true">
          <Icon name="chevron-right" size={14} />
        </span>
        <span className="truncate">{p?.name ?? "Product name"}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-x-10 lg:gap-y-8">
        {/* Gallery */}
        <div className="min-w-0">
          <div className="overflow-hidden rounded-[6px_24px_6px_24px] border border-line bg-white" role="img" aria-label={`${p?.name ?? "Product"}: ${PHOTO_LABELS[0]}`}>
            <ImageFrame src={p?.imageUrls[0]} alt={p?.name ?? "Product image"} />
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2 sm:gap-3">
            {PHOTO_LABELS.map((x, k) => (
              <div key={x} className={`overflow-hidden rounded-xl border-2 bg-white ${k === 0 ? "border-brand" : "border-line"}`} aria-label={x}>
                <ImageFrame src={p?.imageUrls[k]} alt={`${p?.name ?? "Product"} ${x}`} square />
              </div>
            ))}
          </div>
        </div>

        {/* Buy box */}
        <aside className="min-w-0 space-y-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:sticky lg:top-28 lg:self-start">
          <div className="pn space-y-5 !p-6">
            <div>
              <span className="text-sm font-bold text-brand">{p?.category ?? "Category"}</span>
              <h1 className="mt-1 font-display text-3xl font-extrabold leading-tight">{p?.name ?? "Product name"}</h1>
              <p className="mt-2 text-sm text-muted">
                Brand {p?.brand ?? dash} · Part no. {p?.partNumber ?? dash}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold">
                <span className="text-spark">
                  <Icon name="star" size={16} />
                </span>
                {dash}
                <span className="font-medium text-muted">(0 reviews)</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Chip>{p?.stock === undefined ? "Stock status" : p.stock > 0 ? "In stock" : "Out of stock"}</Chip>
                <Chip>{p?.condition ?? "Condition"}</Chip>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-muted">{priceLabel}</p>
              <p className="mt-1 font-display text-4xl font-extrabold leading-none">
                {p ? formatMoney(p.price) : dash}
                {p?.wasPrice ? <s className="ml-2 text-lg font-medium text-muted">{formatMoney(p.wasPrice)}</s> : null}
              </p>
            </div>
            <ProductBuyPanel mode={mode} productName={p?.name} minOrder={undefined} />
          </div>

          <div className="pn">
            <h2 className="mb-4 font-display text-lg font-extrabold">Sold by</h2>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy font-display font-extrabold text-white">
                {seller ? seller.name.split(" ").map((w) => w[0]).slice(0, 2).join("") : <Icon name="store" size={20} />}
              </div>
              <div className="min-w-0 flex-1">
                <b className="flex items-center gap-1.5 font-display leading-tight">
                  {seller ? seller.name : "Seller name"}
                  {seller?.verified && <VerifiedTick kind={seller.kind} />}
                </b>
                <p className="mt-0.5 text-sm text-muted">{seller ? (seller.kind === "individual" ? "Private seller · reviewed by Tòrkárà" : `Verified ${seller.kind}`) : "Verified merchant or distributor"}</p>
              </div>
            </div>
            <p className="mt-3 flex items-center gap-2 text-sm text-muted">
              <span className="text-brand">
                <Icon name="map-pin" size={16} />
              </span>
              Ships from {seller?.city ?? dash}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                ["Rating", dash],
                ["Followers", "0"],
                ["Products", "0"],
              ].map(([l, v]) => (
                <div key={l} className="rounded-xl bg-tint py-2.5">
                  <b className="block font-display text-lg font-extrabold">{v}</b>
                  <span className="text-xs text-muted">{l}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {seller ? (
                <Link className="btn bl sm" href={`/store/${seller.id}`}>
                  View store
                </Link>
              ) : (
                <PendingButton tone="outline" small>
                  View store
                </PendingButton>
              )}
              <PendingButton tone="outline" small>
                Message
              </PendingButton>
            </div>
          </div>
        </aside>

        {/* Details */}
        <div className="pn min-w-0 !p-0 lg:col-start-1 lg:row-start-2">
          <Section id="sec-desc" title="Description">
            <p className="text-[15px] leading-relaxed text-muted">{p?.description ?? "The seller’s description of the part appears here."}</p>
            <ul className="mt-3 list-inside list-disc space-y-1 text-[15px]">
              <li>Condition: {p?.condition ?? dash}</li>
              <li>Brand: {p?.brand ?? dash}</li>
              <li>In the box: {p ? `1 × ${p.name.toLowerCase()}` : dash}</li>
            </ul>
          </Section>
          <Section id="sec-spec" title="Specifications">
            <Rows rows={[["Category", p?.category ?? dash], ["Condition", p?.condition ?? dash], ["Brand", p?.brand ?? dash], ["Part number", p?.partNumber ?? dash]]} />
          </Section>
          <Section id="sec-fit" title="Vehicle compatibility">
            <p className="text-[15px]">Fits {p?.fitment ? <b>{p.fitment}</b> : <span className="text-muted">the vehicles the seller lists.</span>}</p>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted">
              <span className="mt-px shrink-0 text-brand">
                <Icon name="car" size={16} />
              </span>
              <span>Always compare the part number and your vehicle’s VIN before you order.</span>
            </p>
          </Section>
          <Section id="sec-del" title="Delivery">
            <div className="grid gap-3 sm:grid-cols-2">
              <Option icon="truck" title="Doorstep Delivery" text="Delivered to your address." />
              <Option icon="map-pin" title="Pickup Station" text="Collect from a pickup station near you." />
            </div>
            <p className="mt-3 text-sm text-muted">Delivery prices are calculated at checkout through GIG Logistics, from the seller’s pickup address to you.</p>
          </Section>
          <Section id="sec-ship">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                <span>
                  <span className="block font-display text-lg font-extrabold">Shipping information</span>
                  <span className="text-sm text-muted">Package weight and size</span>
                </span>
                <span className="shrink-0 text-brand transition group-open:rotate-180">
                  <Icon name="chevron-down" size={20} />
                </span>
              </summary>
              <div className="mt-3">
                <Rows rows={[["Package weight", NOTE], ["Package length", NOTE], ["Package width", NOTE], ["Package height", NOTE]]} />
              </div>
              <p className="mt-2 text-xs text-muted">These measurements are used to calculate delivery prices at checkout.</p>
            </details>
          </Section>
          <Section id="sec-prot" title="Buyer protection">
            <div className="flex items-start gap-3 rounded-2xl bg-tint p-4">
              <span className="mt-0.5 shrink-0 text-brand">
                <Icon name="shield" size={22} />
              </span>
              <div className="text-sm">
                <b className="font-display">Tòrkárà Shield</b>
                <p className="mt-1">Payment protected by Tòrkárà Shield for 5 days after delivery.</p>
                <p className="mt-1">
                  Return or refund if it does not fit, is wrong, damaged or not as described.{" "}
                  <Link className="font-extrabold text-brand" href="/legal/buyer-protection">
                    Buyer protection
                  </Link>
                </p>
              </div>
            </div>
            <button type="button" disabled className="mt-4 flex items-center gap-1.5 text-xs font-bold text-muted" title="Available when accounts are connected">
              <Icon name="flag" size={14} />
              Report this listing
            </button>
          </Section>
          <Section id="sec-rev" title="Ratings and reviews">
            <div className="grid gap-5 md:grid-cols-[200px_1fr]">
              <div className="rounded-2xl bg-tint p-5">
                <p className="font-display text-5xl font-extrabold">{dash}</p>
                <p className="mt-1 text-sm text-muted">{reviews.length} reviews</p>
              </div>
              <div>
                {[5, 4, 3, 2, 1].map((k) => {
                  const pct = reviews.length ? Math.round((reviews.filter((r) => r.rating === k).length / reviews.length) * 100) : 0;
                  return (
                    <div key={k}>
                      <p className="mt-2 text-sm text-muted">{k} {k === 1 ? "star" : "stars"}</p>
                      <div className="h-2 overflow-hidden rounded-full bg-tint">
                        <div className="h-full bg-spark" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="mt-5 space-y-4">
              {reviews.length === 0 ? (
                <p className="border-t border-line pt-4 text-sm text-muted">No reviews yet. Reviews from verified purchases appear here.</p>
              ) : (
                reviews.slice(0, 3).map((r) => (
                  <div key={r.id} className="flex items-start gap-3 border-t border-line pt-4">
                    <div className="min-w-0 flex-1">
                      <b>{r.rating} stars</b>
                      <p className="text-sm text-muted">{r.authorName} · {r.createdAt} · verified purchase</p>
                      <p className="mt-1 text-[15px]">{r.body}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Section>
        </div>
      </div>

      <section>
        <h2 className="mb-4 font-display text-xl font-extrabold">You may also like</h2>
        {related.length ? (
          <ProductGrid products={related} />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4" aria-label="No related parts yet">
            {Array.from({ length: 4 }).map((_, i) => (
              <GhostProductCard key={i} />
            ))}
          </div>
        )}
      </section>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-panel/95 px-4 py-3 backdrop-blur lg:hidden" style={{ paddingBottom: "max(12px,env(safe-area-inset-bottom))" }}>
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <p className="min-w-0 flex-1 font-display text-lg font-extrabold">{p ? formatMoney(p.price) : dash}</p>
          <PendingButton tone={mode === "fixed" ? "spark" : "brand"}>{mode === "fixed" ? "Add to cart" : mode === "offer" ? "Make an offer" : "Request quote"}</PendingButton>
        </div>
      </div>
    </div>
  );
}
