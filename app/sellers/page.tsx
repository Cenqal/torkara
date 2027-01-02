import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead } from "@/components/ui/primitives";
import { SellerDirectory } from "@/components/seller/SellerDirectory";
import { listSellers, listSponsoredSellers } from "@/lib/data";

export const metadata = { title: "Verified sellers | Tòrkárà" };

export default async function SellersPage() {
  const [{ items }, sponsored] = await Promise.all([listSellers(), listSponsoredSellers()]);
  return (
    <SiteShell>
      <PageHead eyebrow="VERIFIED SELLERS" title="Verified sellers" sub="Every seller passes business verification before listing." icon="badge-check" />
      <SellerDirectory sellers={items} sponsored={sponsored} />
    </SiteShell>
  );
}
