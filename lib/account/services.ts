/**
 * Account service layer (individual, merchant, distributor). Every call maps to a PROPOSED /me/... endpoint (docs/ACCOUNT_API.md);
 * none exists yet, so without NEXT_PUBLIC_API_BASE_URL every call rejects with `not_connected`.
 */
import { apiRequest, apiUpload, newIdempotencyKey } from "@/lib/admin/api";
import type {
  AccountKey, AccountRecords, AccountSummary, ActionRequest, ActionResponse, CreateResponse, DepositIntent, DetailResponse, ListQuery, ListResponse,
  MessageRecord, ReviewsSummary, SellerReport, UploadResult, WalletInfo,
} from "./types";

const listParams = (q: ListQuery) => ({
  search: q.search?.trim() || undefined, tab: q.tab && q.tab !== "all" ? q.tab : undefined, sort: q.sort, dir: q.sort ? q.dir : undefined, page: q.page, pageSize: q.pageSize,
  ...Object.fromEntries(Object.entries(q.filters ?? {}).filter(([, v]) => v && v !== "all").map(([k, v]) => [`filter[${k}]`, v])),
});

export function accountService<K extends AccountKey>(key: K) {
  type R = AccountRecords[K];
  const base = `/me/${key}`;
  return {
    /** GET /me/{resource}?search&tab&filter[x]&sort&dir&page&pageSize */
    list: (q: ListQuery, signal?: AbortSignal) => apiRequest<ListResponse<R>>("GET", base, { query: listParams(q), signal }),
    /** GET /me/{resource}/{reference} */
    detail: (reference: string, signal?: AbortSignal) => apiRequest<DetailResponse<R>>("GET", `${base}/${encodeURIComponent(reference)}`, { signal }),
    /** POST /me/{resource}/{reference}/actions/{action} with Idempotency-Key */
    act: (reference: string, action: string, body: ActionRequest, idempotencyKey = newIdempotencyKey()) =>
      apiRequest<ActionResponse>("POST", `${base}/${encodeURIComponent(reference)}/actions/${action}`, { body, idempotencyKey }),
    /** POST /me/{resource} */
    create: (body: Record<string, unknown>, idempotencyKey = newIdempotencyKey()) => apiRequest<CreateResponse>("POST", base, { body, idempotencyKey }),
    /** PUT /me/{resource}/{reference} (edit) */
    update: (reference: string, body: Record<string, unknown>, idempotencyKey = newIdempotencyKey()) => apiRequest<ActionResponse>("PUT", `${base}/${encodeURIComponent(reference)}`, { body, idempotencyKey }),
    /** DELETE /me/{resource}/{reference} (only where the record allows it) */
    remove: (reference: string, idempotencyKey = newIdempotencyKey()) => apiRequest<ActionResponse>("DELETE", `${base}/${encodeURIComponent(reference)}`, { idempotencyKey }),
  };
}

export const summaryService = { /** GET /me/summary */ get: (signal?: AbortSignal) => apiRequest<AccountSummary>("GET", "/me/summary", { signal }) };
export const reportService = { /** GET /me/reports?days= */ get: (days: number, signal?: AbortSignal) => apiRequest<SellerReport>("GET", "/me/reports", { query: { days }, signal }),
  /** GET /me/reports/export?days= (CSV) is fetched through apiDownload by the page. */ };
export const reviewsSummaryService = { /** GET /me/reviews/summary */ get: (signal?: AbortSignal) => apiRequest<ReviewsSummary>("GET", "/me/reviews/summary", { signal }) };
export const messageService = {
  /** GET /me/conversations/{reference}/messages */ list: (reference: string, signal?: AbortSignal) => apiRequest<{ items: MessageRecord[] }>("GET", `/me/conversations/${encodeURIComponent(reference)}/messages`, { signal }),
  /** POST /me/conversations/{reference}/messages { text }: the server filters contact details and links. */
  send: (reference: string, text: string, idempotencyKey = newIdempotencyKey()) => apiRequest<{ message: MessageRecord }>("POST", `/me/conversations/${encodeURIComponent(reference)}/messages`, { body: { text }, idempotencyKey }),
  /** POST /me/conversations/{reference}/read */ markRead: (reference: string) => apiRequest<void>("POST", `/me/conversations/${encodeURIComponent(reference)}/read`),
};
export const walletService = {
  /** GET /me/wallet */ get: (signal?: AbortSignal) => apiRequest<WalletInfo>("GET", "/me/wallet", { signal }),
  /** POST /me/wallet/setup { pin, bankAccount? }: the PIN is hashed by the server; the browser never stores it. */
  setup: (pin: string, bankAccount?: { bankName: string; accountNumber: string; holderName: string }, idempotencyKey = newIdempotencyKey()) =>
    apiRequest<ActionResponse>("POST", "/me/wallet/setup", { body: { pin, bankAccount }, idempotencyKey }),
  /** POST /me/wallet/deposits { amount, method }: returns where to pay; the balance changes only after the processor confirms to the server. */
  deposit: (amount: number, method: string, idempotencyKey = newIdempotencyKey()) => apiRequest<DepositIntent>("POST", "/me/wallet/deposits", { body: { amount, method }, idempotencyKey }),
  /** POST /me/wallet/withdrawals { amount, bankAccountReference, pin }: the server verifies the PIN, limits and balance. */
  withdraw: (amount: number, bankAccountReference: string, pin: string, idempotencyKey = newIdempotencyKey()) =>
    apiRequest<ActionResponse>("POST", "/me/wallet/withdrawals", { body: { amount, bankAccountReference, pin }, idempotencyKey }),
  /** POST /me/wallet/pin { currentPin, newPin }: the server checks the current PIN (with attempt limits) and stores only a hash. */
  changePin: (currentPin: string, newPin: string, idempotencyKey = newIdempotencyKey()) =>
    apiRequest<ActionResponse>("POST", "/me/wallet/pin", { body: { currentPin, newPin }, idempotencyKey }),
};
export const uploadService = {
  /** POST /me/uploads (multipart). Never treat a file as uploaded until this resolves. */
  upload: (file: File, purpose: "product" | "evidence" | "identity" | "logo" | "pricelist") => apiUpload<UploadResult>("/me/uploads", file, purpose),
};
export const profileService = {
  /** PUT /me/profile (name, phone, gender, and for sellers the store details). Usernames are never editable. */
  save: (body: Record<string, unknown>, idempotencyKey = newIdempotencyKey()) => apiRequest<ActionResponse>("PUT", "/me/profile", { body, idempotencyKey }),
  /** POST /me/password { current, next } */ changePassword: (current: string, next: string, idempotencyKey = newIdempotencyKey()) => apiRequest<ActionResponse>("POST", "/me/password", { body: { current, next }, idempotencyKey }),
  /** GET /me/notification-preferences → { [key]: boolean } */ getPreferences: (signal?: AbortSignal) => apiRequest<Record<string, boolean>>("GET", "/me/notification-preferences", { signal }),
  /** PUT /me/notification-preferences */ savePreferences: (body: Record<string, boolean>) => apiRequest<ActionResponse>("PUT", "/me/notification-preferences", { body }),
  /** POST /me/identity { nin }: stored encrypted by the server, never echoed back. */ submitNin: (nin: string, idempotencyKey = newIdempotencyKey()) => apiRequest<ActionResponse>("POST", "/me/identity", { body: { nin }, idempotencyKey }),
};
export const offerRulesService = {
  /** PUT /me/offer-rules { autoAcceptAtOrAbove: number | null, autoDeclineBelow: number | null } (merchant, distributor). The server applies them to new offers. */
  save: (body: { autoAcceptAtOrAbove: number | null; autoDeclineBelow: number | null }, idempotencyKey = newIdempotencyKey()) => apiRequest<ActionResponse>("PUT", "/me/offer-rules", { body, idempotencyKey }),
};
