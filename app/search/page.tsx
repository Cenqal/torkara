import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead } from "@/components/ui/primitives";
import { ProductBrowser } from "@/components/search/ProductBrowser";
import { SponsoredSearch } from "@/components/home/AdSections";
import { listProducts, listSponsoredSearch } from "@/lib/data";

export const metadata = { title: "All parts | Tòrkárà" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const term = q?.trim();
  const [{ items }, sponsored] = await Promise.all([listProducts({ q: term }), term ? listSponsoredSearch(term) : Promise.resolve([])]);
  return (
    <SiteShell>
      <PageHead
        eyebrow={term ? "SEARCH RESULTS" : "ALL PARTS"}
        title={term ? `Results for “${term}”` : "All parts"}
        sub={term ? "Parts that match your search." : "Browse spare parts from merchants, distributors and approved individual sellers."}
        icon="layers"
      />
      <SponsoredSearch parts={sponsored} />
      <ProductBrowser products={items} showCategory />
    </SiteShell>
  );
}
