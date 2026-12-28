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
  q?: string;
  category?: string;
  mode?: ListingMode;
  sellerId?: string;
  page?: number;
}
