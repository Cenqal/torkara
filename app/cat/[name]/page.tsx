import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead } from "@/components/ui/primitives";
import { ProductBrowser } from "@/components/search/ProductBrowser";
import { SYSTEMS } from "@/lib/content/categories";
import { listProducts } from "@/lib/data";

export default async function CategoryPage({ params }: { params: Promise<{ name: string }> }) {
  const name = decodeURIComponent((await params).name);
  if (!(SYSTEMS as readonly string[]).includes(name)) notFound();
  const { items } = await listProducts({ category: name });
  return (
    <SiteShell>
      <PageHead eyebrow="CATEGORY" title={name} sub="From verified sellers, ready to ship." />
      <ProductBrowser products={items} />
    </SiteShell>
  );
}
