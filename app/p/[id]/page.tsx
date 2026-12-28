import { SiteShell } from "@/components/layout/SiteShell";
import { ProductDetail } from "@/components/product/ProductDetail";
import { getProduct, getSeller, listReviews, listProducts } from "@/lib/data";

export const metadata = { title: "Product | Tòrkárà" };

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  const [seller, reviews, related] = await Promise.all([
    product ? getSeller(product.sellerId) : Promise.resolve(null),
    listReviews({ productId: id }),
    product ? listProducts({ category: product.category }) : Promise.resolve({ items: [], total: 0 }),
  ]);
  return (
    <SiteShell>
      <ProductDetail product={product} seller={seller} reviews={reviews.items} related={related.items.filter((x) => x.id !== id).slice(0, 4)} />
    </SiteShell>
  );
}
