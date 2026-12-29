import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead } from "@/components/ui/primitives";
import { ProductBrowser } from "@/components/search/ProductBrowser";

export const metadata = { title: "Flash sales | Tòrkárà" };

export default function FlashPage() {
  return (
    <SiteShell>
      <PageHead
        eyebrow="FLASH SALES"
        title="Limited stock. Limited time."
        sub="Fixed prices, verified sellers."
      />
      <ProductBrowser products={[]} hide={["mode"]} showCategory />
    </SiteShell>
  );
}
