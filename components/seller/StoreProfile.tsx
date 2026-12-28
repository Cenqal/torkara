import type { Seller, Product, Review } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";
import { Initials, PendingButton, VerifiedTick } from "@/components/ui/primitives";
import { ProductGrid } from "@/components/product/ProductGrid";
import { GhostProductCard } from "@/components/product/ProductCard";

const KIND_LABEL = { official: "Official store", merchant: "Merchant", distributor: "Distributor", individual: "Individual seller" } as const;

/** Store profile. `seller` is null until a store exists: banner, logo, info and product areas stay in place, empty. */
export function StoreProfile({ seller: s, products, reviews }: { seller: Seller | null; products: Product[]; reviews: Review[] }) {
  const d = s?.kind === "distributor";
  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-[28px] border border-line bg-panel" style={{ boxShadow: "0 2px 4px rgba(11,27,77,.04),0 24px 60px rgba(11,27,77,.10)" }}>
        <div className="relative h-36 overflow-hidden bg-tint sm:h-56" style={s?.bannerUrl ? { backgroundImage: `url(${s.bannerUrl})`, backgroundSize: "cover" } : undefined} aria-hidden="true" />
        <div className="px-4 pb-6 sm:px-8 sm:pb-8">
          <div className="relative z-10 -mt-12 flex items-end justify-between gap-3 sm:-mt-16">
            <span className="inline-flex">
              {s ? (
                <Initials name={s.name} kind={s.kind} className="h-24 w-24 text-3xl shadow-xl ring-4 ring-white sm:h-32 sm:w-32 sm:text-4xl" />
              ) : (
                <span className="flex h-24 w-24 items-center justify-center rounded-[22%] bg-tint text-brand shadow-xl ring-4 ring-white sm:h-32 sm:w-32">
                  <Icon name="store" size={36} />
                </span>
              )}
            </span>
            <div className="flex items-center gap-2 pb-1" style={{ marginBottom: -6 }}>
              <button type="button" disabled className="ib" aria-label="Share this profile" title="Share">
                <Icon name="share" size={18} />
              </button>
            </div>
          </div>
          <div className="mt-3 min-w-0">
            <h1 className="pname font-display font-extrabold">
              <span>{s?.name ?? "Store name"}</span>
              {s?.verified && (
                <span className="ml-2 inline-block align-middle">
                  <VerifiedTick kind={s.kind} size={24} />
                </span>
              )}
            </h1>
            <p className="text-sm text-muted">@{s?.username ?? "storename"}</p>
          </div>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">{s?.tagline ?? <span className="text-muted">This store has not added a bio yet.</span>}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted">
            <li className="flex items-center gap-1.5"><Icon name="store" size={16} />{s ? KIND_LABEL[s.kind] : "Seller type"}</li>
            <li className="flex items-center gap-1.5"><Icon name="globe" size={16} />{s?.city ?? s?.country ?? "Location"}</li>
            <li className="flex items-center gap-1.5"><Icon name="clock" size={16} />Replies within 24 hours</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
            {[[String(s?.followerCount ?? 0), "Followers"], ["0", "Following"], [String(products.length), d ? "Bulk" : "Products"]].map(([v, l]) => (
              <span key={l}><b className="font-display font-extrabold">{v}</b> <span className="text-muted">{l}</span></span>
            ))}
          </div>
          <div className="mt-5 flex gap-3 sm:max-w-md">
            <PendingButton tone="outline" className="min-w-0 flex-1"><span className="inline-flex items-center justify-center gap-2"><Icon name="message" size={18} />Message</span></PendingButton>
            <PendingButton tone="spark" className="min-w-0 flex-1"><span className="inline-flex items-center justify-center gap-2"><Icon name="UserPlus" size={18} />Follow</span></PendingButton>
          </div>
        </div>
      </section>

      {s?.about && (
        <section className="rounded-[24px] border border-line bg-panel p-5 sm:p-6">
          <h2 className="font-display text-base font-bold">About {s.name}</h2>
          <p className="mt-2 max-w-3xl whitespace-pre-line text-sm leading-relaxed text-muted">{s.about}</p>
        </section>
      )}

      <nav className="hrow flex gap-2 overflow-x-auto" aria-label="Store sections">
        <a href="#st-products" className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white">{d ? "Catalogue" : "Products"}</a>
        <a href="#st-reviews" className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-panel px-5 py-2.5 text-sm font-bold">
          Reviews<span className="inline-flex items-center gap-1 text-muted"><span className="text-[#E0A100]" aria-hidden="true">★</span>{s?.rating ?? "—"}</span>
        </a>
      </nav>

      <section id="st-products" className="scroll-mt-28">
        <h2 className="mb-4 font-display text-xl font-extrabold sm:text-2xl">{d ? "Wholesale catalogue" : "All products"}</h2>
        {products.length ? (
          <ProductGrid products={products} />
        ) : (
          <div className="relative">
            <div className="grid-c" aria-hidden="true">
              {Array.from({ length: 4 }).map((_, i) => <GhostProductCard key={i} />)}
            </div>
            <p className="absolute inset-x-0 top-1/3 mx-auto w-fit max-w-[90%] rounded-full bg-panel px-5 py-2.5 text-center text-sm font-bold text-muted shadow-md ring-1 ring-line">No products yet</p>
          </div>
        )}
      </section>

      <section id="st-reviews" className="scroll-mt-28">
        <h2 className="mb-4 font-display text-xl font-extrabold sm:text-2xl">Ratings and reviews</h2>
        {reviews.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {reviews.slice(0, 4).map((r) => (
              <div key={r.id} className="pn">
                <b>{r.rating} stars</b>
                <p className="text-sm text-muted">{r.authorName} · {r.createdAt} · verified purchase</p>
                <p className="mt-1 text-[15px]">{r.body}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted">No reviews yet. Reviews from verified purchases appear here.</p>
        )}
      </section>
    </div>
  );
}
