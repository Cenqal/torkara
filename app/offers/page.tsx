import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead, SectionHead } from "@/components/ui/primitives";
import { ProductBrowser } from "@/components/search/ProductBrowser";
import { listProducts } from "@/lib/data";

export const metadata = { title: "Make an offer | Tòrkárà" };

export default async function OffersPage() {
  const { items } = await listProducts({ mode: "offer" });
  return (
    <SiteShell>
      <PageHead eyebrow="NEGOTIABLE PARTS" title="Parts open to your offer" sub="Every part here is sold by negotiation. Send your price, and the merchant accepts or counters." icon="tag" />
      <SectionHead title="All negotiable parts" />
      <ProductBrowser products={items} hide={["mode"]} showCategory />
    </SiteShell>
  );
}
