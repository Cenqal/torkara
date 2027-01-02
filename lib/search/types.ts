import type { SellerKind } from "@/lib/types";

/**
 * Quick suggestions shown under the header search box while typing. The server decides what appears and in what order:
 * the frontend never ranks, filters or promotes anything itself.
 */
export interface SuggestPart {
  /** Public product id used in /p/{id}. */
  id: string;
  name: string;
  /** Naira. */
  price: number;
  sellerName: string;
  /** True only for a paid sponsored-search placement that is live now. The server sets this; the label is always shown when it is true. */
  sponsored?: boolean;
  /** Opaque placement reference for a sponsored part, sent back when the person opens it. Not a secret and never put in the address. */
  adRef?: string;
}
export interface SuggestStore {
  /** Public store id used in /store/{id}. */
  id: string;
  name: string;
  kind: SellerKind;
  verified?: boolean;
  location?: string;
  avatarUrl?: string;
}
export interface SuggestPerson {
  username: string;
  displayName: string;
  avatarUrl?: string;
}
export interface SuggestResponse {
  /** The text these suggestions answer, so a late response for older text can be ignored. */
  query: string;
  /** Sponsored parts come first, then organic parts. At most three of each section are shown. */
  parts: SuggestPart[];
  merchants: SuggestStore[];
  distributors: SuggestStore[];
  /** Only returned when the person is signed in. */
  people?: SuggestPerson[];
}
