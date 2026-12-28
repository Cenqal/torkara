import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHead, SeeMore } from "@/components/ui/primitives";
import { HEADER_SYSTEMS, SYSTEMS, SYSTEM_ICONS } from "@/lib/content/categories";
import { ProductRail, type RailLimits } from "@/components/product/ProductGrid";
import type { Product, Seller } from "@/lib/types";

function ValueCell({ icon, title, text, href }: { icon: string; title: string; text: string; href: string }) {
  return (
    <Link href={href} className="flex items-center gap-3 bg-panel p-4 transition hover:bg-tint sm:p-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-tint text-brand"><Icon name={icon} size={22} /></span>
      <span className="min-w-0">
        <b className="block text-sm sm:text-[15px]">{title}</b>
        <span className="block text-xs text-muted sm:text-[13px]">{text}</span>
      </span>
    </Link>
  );
}

export function ValueStrip() {
  return (
    <section aria-label="Why Tòrkárà" className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      <ValueCell icon="shield" title="Tòrkárà Shield" text="Payment protected until your order arrives" href="/legal/buyer-protection" />
      <ValueCell icon="badge-check" title="Verified sellers" text="Every store is checked first" href="/sellers" />
      <ValueCell icon="tag" title="Name your price" text="Make an offer, sellers counter" href="/offers" />
      <ValueCell icon="scale" title="Compare sellers" text="Find the best offer fast" href="/compare" />
    </section>
  );
}

export function CategoryGrid() {
  const ordered = [...HEADER_SYSTEMS, ...SYSTEMS.filter((c) => !HEADER_SYSTEMS.includes(c))];
  return (
    <section aria-label="Shop by category">
      <SectionHead
        title="Shop by category"
        right={
          <Link href="/categories" className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand lg:hidden">
            All categories <Icon name="arrow-right" size={16} />
          </Link>
        }
      />
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3 lg:grid-cols-9">
        {ordered.map((c) => (
          <Link
            key={c}
            href={`/cat/${encodeURIComponent(c)}`}
            className={`group ${HEADER_SYSTEMS.includes(c) ? "flex" : "hidden lg:flex"} flex-col items-center gap-2 rounded-2xl border border-line bg-panel p-3 text-center transition hover:-translate-y-0.5 hover:border-brand hover:shadow-lg sm:p-4`}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-tint text-brand transition group-hover:bg-brand group-hover:text-white sm:h-14 sm:w-14">
              <Icon name={SYSTEM_ICONS[c] ?? "package"} size={26} />
            </span>
            <span className="text-[11px] font-bold leading-tight sm:text-sm">{c}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ProductSection({ title, label, href, products, limits, emptyText }: { title: string; label?: string; href?: string; products: Product[]; limits: RailLimits; emptyText: string }) {
  return (
    <section aria-label={label ?? title}>
      <SectionHead title={title} right={href ? <SeeMore href={href} label={label === "Flash sales" ? "View all" : "See more"} /> : undefined} />
      <ProductRail products={products} limits={limits} emptyText={emptyText} />
    </section>
  );
}

export function VerifiedSellersSection({ sellers }: { sellers: Seller[] }) {
  return (
    <section aria-label="Verified sellers" className="grid gap-7 overflow-hidden rounded-[28px] bg-navy p-6 text-white md:p-10 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.4fr)] lg:items-center lg:gap-12">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold tracking-wide" style={{ background: "rgba(255,255,255,.12)" }}>
          <Icon name="badge-check" size={14} />VERIFIED SELLERS
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight md:text-4xl">Buy from stores we have checked.</h2>
        <p className="mt-3 max-w-md" style={{ color: "#C9D4F5" }}>Business registration and identity are verified before a seller can list a single part.</p>
        <Link href="/sellers" className="btn bs go mt-6">View all sellers</Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {sellers.length === 0
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 rounded-2xl p-3" style={{ background: "rgba(255,255,255,.08)" }} aria-hidden="true">
                <span className="h-12 w-12 shrink-0 rounded-[22%]" style={{ background: "rgba(255,255,255,.14)" }} />
                <span className="flex-1 space-y-2"><span className="block h-3 w-2/3 rounded-full" style={{ background: "rgba(255,255,255,.18)" }} /><span className="block h-2.5 w-1/3 rounded-full" style={{ background: "rgba(255,255,255,.12)" }} /></span>
              </div>
            ))
          : sellers.slice(0, 4).map((s) => (
              <Link key={s.id} href={`/store/${s.id}`} className="flex items-center gap-3 rounded-2xl p-3" style={{ background: "rgba(255,255,255,.08)" }}>
                <b className="truncate">{s.name}</b>
              </Link>
            ))}
      </div>
    </section>
  );
}

export function SellCta() {
  return (
    <section className="flex flex-col items-start justify-between gap-4 rounded-[28px] bg-brand p-6 text-white md:flex-row md:items-center md:p-8">
      <div>
        <h2 className="font-display text-2xl font-extrabold md:text-3xl">Got parts on your shelf? Sell them here.</h2>
        <p className="mt-1.5">Reach buyers, mechanics and fleets from one Seller Center.</p>
      </div>
      <Link href="/seller" className="btn bs shrink-0">Explore Seller Center</Link>
    </section>
  );
}
