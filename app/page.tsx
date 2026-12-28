import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { AnnouncementTicker } from "@/components/layout/AnnouncementTicker";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { CategoryGrid, ProductSection, SellCta, ValueStrip, VerifiedSellersSection } from "@/components/home/HomeSections";
import { listProducts, listSellers } from "@/lib/data";

export default async function HomePage() {
  const [picks, offers, sellers] = await Promise.all([
    listProducts({}),
    listProducts({ mode: "offer" }),
    listSellers(),
  ]);
  return (
    <>
      <SiteHeader />
      <HeroCarousel />
      <main className="mx-auto max-w-[105rem] px-4 pb-6 pt-8 sm:px-8 sm:pt-10">
        <div className="space-y-10 md:space-y-14">
          <ValueStrip />
          <CategoryGrid />
          <div className="an-full"><AnnouncementTicker /></div>
          <ProductSection title="Flash sales" href="/flash" products={[]} limits={[4, 6, 8, 10, 12]} emptyText="Flash sale parts will appear here" />
          <ProductSection title="Picked for you" href="/search" products={picks.items} limits={[8, 12, 16, 20, 24]} emptyText="Parts will appear here as sellers list them" />
          <ProductSection title="Open to offers" href="/offers" products={offers.items} limits={[4, 6, 8, 10, 12]} emptyText="Parts open to offers will appear here" />
          <VerifiedSellersSection sellers={sellers.items} />
          <SellCta />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
