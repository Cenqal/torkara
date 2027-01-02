import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Avatar } from "@/components/ui/primitives";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductRail, type RailLimits } from "@/components/product/ProductGrid";
import type { BannerAd, CampaignBanner, Product, Seller, SponsoredSet } from "@/lib/types";

const PALETTE = [
  { bg: "linear-gradient(120deg,#FDEBDD 10%,#FFC9A0)" },
  { bg: "linear-gradient(120deg,#DDF3E4 10%,#A9DDBA)" },
  { bg: "linear-gradient(120deg,#FFF7DC 10%,#F7D26A)" },
] as const;

export function SponsoredLabel() {
  return <span className="inline-flex items-center rounded-full bg-[#FFF7DC] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#8A3B00]">Sponsored</span>;
}

function Banner({ bg, eyebrow, title, sub, cta, tag }: { bg: string; eyebrow: string; title: string; sub: string; cta?: React.ReactNode; tag: string }) {
  return (
    <div className="bn" style={{ background: bg, color: "#0B1B4D" }}>
      <span className="adtag">{tag}</span>
      <div className="min-w-[220px] flex-1"><span className="ey">{eyebrow}</span><h3>{title}</h3><p className="text-sm opacity-90">{sub}</p></div>
      {cta}
    </div>
  );
}

/** Row of up to three paid banners. Renders nothing when no advertiser holds the placement. */
export function PromoRow({ ads }: { ads: BannerAd[] }) {
  const shown = ads.slice(0, 3);
  if (!shown.length) return null;
  return (
    <div className={`grid gap-4 ${shown.length === 2 ? "lg:grid-cols-2" : shown.length === 3 ? "lg:grid-cols-3" : ""}`}>
      {shown.map((a) => <Banner key={a.id} bg={PALETTE[a.style].bg} eyebrow={a.advertiser} title={a.headline} sub={a.details} tag="Sponsored" cta={<Link href={a.href} className="btn bs">Learn more</Link>} />)}
    </div>
  );
}

/** One wide paid banner between sections. Renders nothing when the placement is empty. */
export function WideBanner({ ad }: { ad?: BannerAd }) {
  if (!ad) return null;
  return <PromoRow ads={[ad]} />;
}

/** Platform campaign banners (live now, or starting within five days). */
export function CampaignBanners({ campaigns }: { campaigns: CampaignBanner[] }) {
  const shown = campaigns.slice(0, 2);
  if (!shown.length) return null;
  return (
    <section aria-label="Campaigns" className={`grid gap-4 ${shown.length > 1 ? "md:grid-cols-2" : ""}`}>
      {shown.map((c) => <Banner key={c.id} bg={PALETTE[c.style].bg} eyebrow={c.live ? "Live now" : (c.startsLabel ?? "Starting soon")} title={c.name} sub={c.description} tag="Campaign" cta={<Link href={`/promo/${c.id}`} className="btn bs sm">See deals</Link>} />)}
    </section>
  );
}

function SponsoredSection({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section aria-label={title}>
      <div className="mb-2 flex items-center gap-2"><h2 className="font-display text-lg font-extrabold sm:text-xl">{title}</h2><SponsoredLabel /></div>
      {note && <p className="mb-3 text-xs text-muted">{note}</p>}
      {children}
    </section>
  );
}

/** Sponsored parts and featured stores. Renders nothing when there are none. */
export function SponsoredHome({ set }: { set: SponsoredSet }) {
  if (!set.parts.length && !set.stores.length) return null;
  return (
    <div className="space-y-6">
      {set.parts.length > 0 && (
        <SponsoredSection title="Sponsored parts">
          <div className="hg">{set.parts.slice(0, 4).map((p) => <div key={p.id} className="hgi"><div className="rounded-2xl ring-1 ring-[#F7D26A]"><p className="px-3 pt-2"><SponsoredLabel /></p><ProductCard product={p} /></div></div>)}</div>
        </SponsoredSection>
      )}
      {set.stores.length > 0 && (
        <SponsoredSection title="Featured stores" note="Stores that chose to be featured. All stores are verified.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {set.stores.slice(0, 4).map((s) => (
              <Link key={s.id} href={`/store/${s.id}`} className="flex items-center gap-3 rounded-2xl border border-[#F7D26A] bg-panel p-4 transition hover:shadow-lg">
                <Avatar name={s.name} kind={s.kind} src={s.avatarUrl} className="h-14 w-14 text-lg" />
                <span className="min-w-0 flex-1"><span className="block"><SponsoredLabel /></span><b className="mt-1 block truncate font-display">{s.name}</b>{s.tagline && <span className="block truncate text-sm text-muted">{s.tagline}</span>}</span>
                <Icon name="arrow-right" size={18} />
              </Link>
            ))}
          </div>
        </SponsoredSection>
      )}
    </div>
  );
}

/** "From stores you follow": the followed stores' parts, or suggested stores to follow when there are none. */
export function FollowingHome({ products, suggested, limits }: { products: Product[]; suggested: Seller[]; limits: RailLimits }) {
  const more = (href: string) => <Link href={href} className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand">See more<Icon name="arrow-right" size={16} /></Link>;
  return (
    <section aria-label="From stores you follow">
      <div className="mb-4 flex items-end justify-between gap-3"><h2 className="font-display text-xl font-extrabold sm:text-2xl">From stores you follow</h2>{more("/following")}</div>
      {products.length ? (
        <ProductRail products={products} limits={limits} />
      ) : (
        <div className="pn flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="flex-1"><b className="font-display text-lg">Follow stores to see their parts here</b><p className="text-sm text-muted">New and popular parts from the merchants you follow will show up on your homepage.</p></div>
          {suggested.length > 0 ? (
            <ul className="grid gap-2 sm:grid-cols-2 lg:w-[560px]">
              {suggested.slice(0, 4).map((s) => (
                <li key={s.id} className="flex items-center gap-2 rounded-2xl border border-line p-2">
                  <Link href={`/store/${s.id}`} className="flex min-w-0 flex-1 items-center gap-2"><Avatar name={s.name} kind={s.kind} src={s.avatarUrl} className="h-9 w-9 text-xs" /><b className="truncate text-sm">{s.name}</b></Link>
                  <Link href={`/store/${s.id}`} className="btn bs sm">Follow</Link>
                </li>
              ))}
            </ul>
          ) : (
            <Link href="/sellers" className="btn bs shrink-0">Find stores to follow</Link>
          )}
        </div>
      )}
    </section>
  );
}

/** Paid sponsored-search placements for the searched words, shown above the organic results. Renders nothing when there are none. */
export function SponsoredSearch({ parts }: { parts: Product[] }) {
  if (!parts.length) return null;
  return (
    <div className="mb-6">
      <SponsoredSection title="Sponsored parts" note="Paid placements for parts that match your search. Other results follow below.">
        <div className="hg">{parts.map((p) => <div key={p.id} className="hgi"><div className="rounded-2xl ring-1 ring-[#F7D26A]"><p className="px-3 pt-2"><SponsoredLabel /></p><ProductCard product={p} /></div></div>)}</div>
      </SponsoredSection>
    </div>
  );
}

/** Paid featured-store placements on the sellers directory, above the organic list. Renders nothing when there are none. */
export function SponsoredStores({ stores, limit = 3 }: { stores: Seller[]; limit?: number }) {
  if (!stores.length) return null;
  return (
    <div className="mb-6">
      <SponsoredSection title="Featured stores" note="Stores that chose to be featured. Other sellers follow below.">
        <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
          {stores.slice(0, limit).map((s) => (
            <Link key={s.id} href={`/store/${s.id}`} className="flex items-center gap-3 rounded-2xl border border-[#F7D26A] bg-panel p-4 transition hover:shadow-lg">
              <Avatar name={s.name} kind={s.kind} src={s.avatarUrl} className="h-14 w-14 text-lg" />
              <span className="min-w-0 flex-1"><span className="block"><SponsoredLabel /></span><b className="mt-1 block truncate font-display">{s.name}</b>{s.tagline && <span className="block truncate text-sm text-muted">{s.tagline}</span>}</span>
              <Icon name="arrow-right" size={18} />
            </Link>
          ))}
        </div>
      </SponsoredSection>
    </div>
  );
}
