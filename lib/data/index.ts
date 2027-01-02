/**
 * Data access boundary.
 * The marketplace launches empty: every function resolves to an empty result. When the backend exists,
 * replace the bodies with real requests; pages already treat all of these as asynchronous data sources.
 */
import type { Paged, Product, ProductQuery, Seller, Review } from "@/lib/types";

const none = <T,>(): Paged<T> => ({ items: [], total: 0 });

export async function listProducts(_query: ProductQuery = {}): Promise<Paged<Product>> {
  return none<Product>();
}
export async function getProduct(_id: string): Promise<Product | null> {
  return null;
}
export async function listSellers(): Promise<Paged<Seller>> {
  return none<Seller>();
}
export async function getSeller(_id: string): Promise<Seller | null> {
  return null;
}
export async function listReviews(_scope: { productId?: string; sellerId?: string }): Promise<Paged<Review>> {
  return none<Review>();
}

import type { BannerAd, CampaignBanner, SponsoredSet } from "@/lib/types";

/** Parts from the stores the signed-in person follows. */
export async function listFollowedProducts(): Promise<Paged<Product>> {
  return none<Product>();
}
/** Live stores worth following, used when the person follows nobody yet. */
export async function listSuggestedStores(): Promise<Paged<Seller>> {
  return none<Seller>();
}
/** Paid banners for a named placement, for example "Home promo row" or "Home wide banner". */
export async function listBannerAds(_placement: string): Promise<BannerAd[]> {
  return [];
}
/** Sponsored parts and featured stores for the homepage. */
export async function getHomeSponsored(): Promise<SponsoredSet> {
  return { parts: [], stores: [] };
}
/** Live campaigns, and campaigns starting within five days. */
export async function listCampaignBanners(): Promise<CampaignBanner[]> {
  return [];
}

/** Notifications for the signed-in account. Empty until the notification service is connected. */
export async function listNotifications(): Promise<import("@/lib/types").AppNotification[]> {
  return [];
}
/** Sponsored-search parts for the searched words: live paid placements only, chosen and ordered by the server. */
export async function listSponsoredSearch(_q: string): Promise<Product[]> {
  return [];
}
/** Paid featured stores for the sellers directory (merchants and distributors on a featured-storefront plan), chosen and ordered by the server. */
export async function listSponsoredSellers(): Promise<Seller[]> {
  return [];
}
