import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead } from "@/components/ui/primitives";
import { SellerDirectory } from "@/components/seller/SellerDirectory";
import { listSellers } from "@/lib/data";

export const metadata = { title: "Verified sellers | Tòrkárà" };

export default async function SellersPage() {
  const { items } = await listSellers();
  return (
    <SiteShell>
      <PageHead eyebrow="VERIFIED SELLERS" title="Verified sellers" sub="Every seller passes business verification before listing." icon="badge-check" />
      <SellerDirectory sellers={items} />
    </SiteShell>
  );
}
