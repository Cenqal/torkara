import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead, SectionHead } from "@/components/ui/primitives";
import { ProductBrowser } from "@/components/search/ProductBrowser";
import { listProducts } from "@/lib/data";

export const metadata = { title: "Bulk quotes | Tòrkárà" };

export default async function BulkPage() {
  const { items } = await listProducts({ mode: "bulk" });
  return (
    <SiteShell>
      <PageHead eyebrow="BULK QUOTES" title="Bulk quotes" sub="Wholesale parts sold in bulk. Open a product and chat for tier pricing." />
      <SectionHead title="Bulk products" />
      <ProductBrowser products={items} hide={["kind"]} showCategory />
    </SiteShell>
  );
}
