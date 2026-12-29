import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead, Panel, IconBox, EmptyState, LinkButton } from "@/components/ui/primitives";

export const metadata = { title: "Compare sellers | Tòrkárà" };

const TILES: readonly [string, string, string][] = [
  ["Compare prices", "See what each merchant charges, for the same part.", "tag"],
  ["Compare conditions", "New or Tokunbo (Used), clearly labelled.", "layers"],
  ["Compare availability", "Know what is in stock, running low or out of stock before you click.", "package"],
  ["Compare where parts ship from", "See each merchant’s pickup location. GIG Logistics prices delivery at checkout.", "truck"],
  ["Compare seller ratings", "Ratings and review counts for every merchant and distributor.", "star"],
  ["Identify the best offer", "We weigh price, speed, condition, stock and rating, then show you why.", "badge-check"],
];

export default function ComparePage() {
  return (
    <SiteShell>
      <div className="space-y-8">
        <PageHead eyebrow="COMPARE SELLERS" title="Same part. Different sellers. Pick the best offer." sub="See prices, condition, stock, delivery and seller ratings side by side, and let Tòrkárà point you to the best offer." icon="scale" />
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TILES.map(([t, d, ic]) => (
            <Panel key={t}><IconBox name={ic} /><b className="mt-3 block">{t}</b><p className="mt-1 text-sm text-muted">{d}</p></Panel>
          ))}
        </section>
        <section>
          <h2 className="mb-3 font-display text-2xl font-extrabold">Parts you can compare</h2>
          <Panel><EmptyState as="h3" icon="scale" title="Nothing to compare yet" text="Parts offered by two or more sellers appear here." cta={<LinkButton href="/search" tone="spark">Browse parts</LinkButton>} /></Panel>
        </section>
      </div>
    </SiteShell>
  );
}
