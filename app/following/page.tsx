import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead, EmptyState, LinkButton, Avatar } from "@/components/ui/primitives";
import { ProductGrid } from "@/components/product/ProductGrid";
import { listFollowedProducts, listSuggestedStores } from "@/lib/data";

export const metadata = { title: "From stores you follow | Tòrkárà" };

export default async function FollowingPage() {
  const [followed, suggested] = await Promise.all([listFollowedProducts(), listSuggestedStores()]);
  return (
    <SiteShell>
      <PageHead eyebrow="FOLLOWING" title="From stores you follow" sub="The latest parts from the merchants and distributors you follow." icon="heart"
        cta={<LinkButton href="/sellers" tone="spark">Find stores to follow</LinkButton>} />
      {followed.items.length ? (
        <ProductGrid products={followed.items} />
      ) : (
        <EmptyState as="h2" icon="store" title="You are not following any stores yet" cta={<LinkButton href="/sellers" tone="spark">Find stores to follow</LinkButton>} />
      )}
      {suggested.items.length > 0 && (
        <section className="mt-10" aria-label="Stores to follow">
          <h2 className="font-display text-xl font-extrabold">Stores to follow</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {suggested.items.map((s) => (
              <li key={s.id}><Link href={`/store/${s.id}`} className="flex items-center gap-3 rounded-2xl border border-line bg-panel p-4 hover:shadow-lg"><Avatar name={s.name} kind={s.kind} src={s.avatarUrl} className="h-11 w-11 text-sm" /><b className="truncate">{s.name}</b></Link></li>
            ))}
          </ul>
        </section>
      )}
    </SiteShell>
  );
}
