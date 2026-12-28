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
