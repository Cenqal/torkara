import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { AnnouncementTicker } from "@/components/layout/AnnouncementTicker";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { CampaignBanners, FollowingHome, PromoRow, SponsoredHome, WideBanner } from "@/components/home/AdSections";
import { CategoryGrid, ProductSection, SellCta, ValueStrip, VerifiedSellersSection } from "@/components/home/HomeSections";
import { getHomeSponsored, listBannerAds, listCampaignBanners, listFollowedProducts, listProducts, listSellers, listSuggestedStores } from "@/lib/data";

export default async function HomePage() {
  const [flash, followed, suggested, promoRow, wide, campaigns, sponsored, picks, offers, sellers] = await Promise.all([
    listProducts({ flash: true }),
    listFollowedProducts(),
    listSuggestedStores(),
    listBannerAds("Home promo row"),
    listBannerAds("Home wide banner"),
    listCampaignBanners(),
    getHomeSponsored(),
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
          <FollowingHome products={followed.items} suggested={suggested.items} limits={[4, 6, 8, 10, 12]} />
          <CampaignBanners campaigns={campaigns} />
          <PromoRow ads={promoRow} />
          <SponsoredHome set={sponsored} />
          <ProductSection title="Flash sales" href="/flash" products={flash.items} limits={[4, 6, 8, 10, 12]} />
          <ProductSection title="Picked for you" href="/search" products={picks.items} limits={[8, 12, 16, 20, 24]} />
          <WideBanner ad={wide[0]} />
          <ProductSection title="Open to offers" href="/offers" products={offers.items} limits={[4, 6, 8, 10, 12]} />
          <VerifiedSellersSection sellers={sellers.items} />
          <SellCta />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
