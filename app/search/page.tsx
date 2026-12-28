import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead } from "@/components/ui/primitives";
import { ProductBrowser } from "@/components/search/ProductBrowser";
import { listProducts } from "@/lib/data";

export const metadata = { title: "All parts | Tòrkárà" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const term = q?.trim();
  const { items } = await listProducts({ q: term });
  return (
    <SiteShell>
      <PageHead
        eyebrow={term ? "SEARCH RESULTS" : "ALL PARTS"}
        title={term ? `Results for “${term}”` : "All parts"}
        sub={term ? "Parts that match your search." : "Browse spare parts from merchants, distributors and approved individual sellers."}
        icon="layers"
      />
      <ProductBrowser products={items} showCategory />
    </SiteShell>
  );
}
