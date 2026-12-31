/**
 * Domain types for the Tòrkárà frontend.
 * These describe the shape the real backend will return; nothing in the app creates records on its own.
 */
export type SellerKind = "individual" | "merchant" | "distributor" | "official";
export type ListingMode = "fixed" | "offer" | "bulk";
export type Condition = "New" | "Tokunbo (Used)";

export interface Money {
  /** Minor-unit-safe amount in the platform base currency; conversion is a display concern. */
  amount: number;
}

export interface Seller {
  id: string;
  kind: SellerKind;
  name: string;
  username?: string;
  avatarUrl?: string;
  bannerUrl?: string;
  tagline?: string;
  about?: string;
  country?: string;
  city?: string;
  verified: boolean;
  followerCount?: number;
  rating?: number;
  reviewCount?: number;
}

export interface Product {
  id: string;
  sellerId: string;
  name: string;
  category: string;
  mode: ListingMode;
  price: number;
  wasPrice?: number;
  /** Set while this fixed-price product is in Flash Sales. Each product picks its own end, at most seven days after it starts. */
  flashEndsAt?: string;
  partNumber?: string;
  brand?: string;
  condition?: Condition;
  fitment?: string;
  description?: string;
  vehicleType?: string;
  imageUrls: string[];
  stock?: number;
}

export interface Review {
  id: string;
  productId?: string;
  sellerId?: string;
  authorName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  body: string;
  createdAt: string;
}

export interface Paged<T> {
  items: T[];
  total: number;
}

export interface ProductQuery {
  /** Only products currently in Flash Sales. */
  flash?: boolean;
  q?: string;
  category?: string;
  mode?: ListingMode;
  sellerId?: string;
  page?: number;
}

/** A paid, labelled banner (homepage promo row, wide banner). Style is one of three presets; there is no uploaded artwork. */
export interface BannerAd {
  id: string;
  advertiser: string;
  headline: string;
  details: string;
  style: 0 | 1 | 2;
  href: string;
}

/** Sponsored placements for a page: parts promoted by sellers and stores that chose to be featured. */
export interface SponsoredSet {
  parts: Product[];
  stores: Seller[];
}

/** A live or about-to-start platform campaign shown as a banner. */
export interface CampaignBanner {
  id: string;
  name: string;
  description: string;
  style: 0 | 1 | 2;
  live: boolean;
  startsLabel?: string;
}

/** One line on a wallet receipt or an order receipt. Amounts are in naira. */
export interface WalletEntry {
  /** Transaction reference issued by the payment processor and stored by the backend. The frontend never creates one; it is absent until the processor returns it. */
  ref?: string;
  type: "deposit" | "withdrawal" | "refund" | "release" | "payment";
  amount: number;
  method?: string;
  status: "successful" | "pending" | "failed";
  at: string;
  balanceAfter?: number;
  note?: string;
}
export interface OrderReceiptData {
  ref: string;
  at: string;
  seller: string;
  items: { name: string; partNumber?: string; qty: number; unitPrice: number }[];
  delivery: number;
  total: number;
  paidWith: string;
}
export type AppNotification =
  | { id: string; kind: "wallet"; title: string; read: boolean; at: string; wallet: WalletEntry }
  | { id: string; kind: "order"; title: string; read: boolean; at: string; order: OrderReceiptData; orderHref?: string }
  | { id: string; kind: "update"; title: string; read: boolean; at: string; text?: string };
