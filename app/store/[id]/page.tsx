import { SiteShell } from "@/components/layout/SiteShell";
import { StoreProfile } from "@/components/seller/StoreProfile";
import { getSeller, listProducts, listReviews } from "@/lib/data";

export const metadata = { title: "Store | Tòrkárà" };

export default async function StorePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [seller, products, reviews] = await Promise.all([getSeller(id), listProducts({ sellerId: id }), listReviews({ sellerId: id })]);
  return (
    <SiteShell>
      <StoreProfile seller={seller} products={products.items} reviews={reviews.items} />
    </SiteShell>
  );
}
