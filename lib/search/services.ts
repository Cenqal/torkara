import { apiRequest } from "@/lib/admin/api";
import type { SuggestResponse } from "@/lib/search/types";

export const searchService = {
  /** GET /search/suggest?q= . Public; the session cookie (if any) lets the server include people. */
  suggest: (q: string, signal?: AbortSignal) => apiRequest<SuggestResponse>("GET", "/search/suggest", { query: { q }, signal }),
  /** POST /search/ads/click {adRef}. Reported when a sponsored suggestion is opened; the server de-duplicates and rate-limits it and owns all billing. */
  adClick: (adRef: string) => apiRequest<void>("POST", "/search/ads/click", { body: { adRef } }),
};
