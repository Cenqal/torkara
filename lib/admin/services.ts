/**
 * Admin service layer: one typed entry point per resource plus summary, settings, lookup and export.
 * Each call maps to a PROPOSED endpoint (docs/ADMIN_API.md). None exists yet; until a backend is configured every call
 * rejects with `not_connected`.
 */
import { apiDownload, apiRequest, newIdempotencyKey } from "./api";
import type { ActionRequest, ActionResponse, AdminSettings, AdminSummary, CreateResponse, DetailResponse, ListQuery, ListResponse, LookupResponse, ResourceKey, ResourceRecords } from "./types";

const listParams = (q: ListQuery) => ({
  search: q.search?.trim() || undefined,
  tab: q.tab && q.tab !== "all" ? q.tab : undefined,
  sort: q.sort, dir: q.sort ? q.dir : undefined,
  page: q.page, pageSize: q.pageSize,
  ...Object.fromEntries(Object.entries(q.filters ?? {}).filter(([, v]) => v && v !== "all").map(([k, v]) => [`filter[${k}]`, v])),
});

export function adminService<K extends ResourceKey>(key: K) {
  type R = ResourceRecords[K];
  const base = `/admin/${key}`;
  return {
    /** GET /admin/{resource}?search&tab&filter[x]&sort&dir&page&pageSize */
    list: (q: ListQuery, signal?: AbortSignal) => apiRequest<ListResponse<R>>("GET", base, { query: listParams(q), signal }),
    /** GET /admin/{resource}/{reference} */
    detail: (reference: string, signal?: AbortSignal) => apiRequest<DetailResponse<R>>("GET", `${base}/${encodeURIComponent(reference)}`, { signal }),
    /** POST /admin/{resource}/{reference}/actions/{action} with Idempotency-Key */
    act: (reference: string, action: string, body: ActionRequest, idempotencyKey = newIdempotencyKey()) =>
      apiRequest<ActionResponse>("POST", `${base}/${encodeURIComponent(reference)}/actions/${action}`, { body, idempotencyKey }),
    /** POST /admin/{resource} */
    create: (body: Record<string, unknown>, idempotencyKey = newIdempotencyKey()) => apiRequest<CreateResponse>("POST", base, { body, idempotencyKey }),
    /** GET /admin/{resource}/export?...  (CSV) */
    exportCsv: (q: ListQuery) => apiDownload(`${base}/export`, { query: listParams({ ...q, page: 1, pageSize: 0 }) }),
  };
}

export const summaryService = {
  /** GET /admin/summary */
  get: (signal?: AbortSignal) => apiRequest<AdminSummary>("GET", "/admin/summary", { signal }),
};
export const settingsService = {
  /** GET /admin/settings */
  get: (signal?: AbortSignal) => apiRequest<AdminSettings>("GET", "/admin/settings", { signal }),
  /** PUT /admin/settings: a partial update; the server validates ranges, records the old and new value and the actor. */
  save: (patch: Partial<AdminSettings>, reason?: string, idempotencyKey = newIdempotencyKey()) => apiRequest<ActionResponse>("PUT", "/admin/settings", { body: { patch, reason }, idempotencyKey }),
};
export const lookupService = {
  /** GET /admin/lookup?reference= (404 only when nothing matches; every lookup is audited) */
  find: (reference: string, signal?: AbortSignal) => apiRequest<LookupResponse>("GET", "/admin/lookup", { query: { reference }, signal }),
};
export const staffService = {
  /** POST /admin/staff/invitations { email, role } */
  invite: (email: string, role: string, idempotencyKey = newIdempotencyKey()) => apiRequest<CreateResponse>("POST", "/admin/staff/invitations", { body: { email, role }, idempotencyKey }),
};
export const moderationService = {
  /** POST /admin/profile-content/removals { account, part, reason } */
  removeProfilePart: (account: string, part: "bio" | "photo" | "banner", reason: string, idempotencyKey = newIdempotencyKey()) =>
    apiRequest<ActionResponse>("POST", "/admin/profile-content/removals", { body: { account, part, reason }, idempotencyKey }),
};
