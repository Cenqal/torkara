/**
 * Central API client for the Admin Dashboard.
 *
 * Security
 *  - Sign-in is a server session in an HttpOnly, Secure, SameSite cookie. The browser sends it with `credentials: "include"`.
 *    No token is ever stored in localStorage, sessionStorage or a JS variable that outlives a request.
 *  - The API base URL is public configuration (NEXT_PUBLIC_API_BASE_URL), not a secret. Never put a key or token in it.
 *  - A CSRF token (if the backend uses one) is fetched from GET /auth/csrf and kept in memory only.
 *  - Role checks in the interface are convenience. The backend authorises every request.
 *
 * With no base URL configured nothing is sent and every call fails with `not_connected`, so the interface shows its
 * honest empty state and never reports a success that did not happen.
 */
import type { ApiErrorBody } from "./types";

export class ApiError extends Error {
  constructor(public code: string, message: string, public status = 0, public fields?: Record<string, string>) { super(message); this.name = "ApiError"; }
  get notConnected() { return this.code === "not_connected"; }
  get notFound() { return this.status === 404; }
}

const rawBase = process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ?? "";
export const API_BASE = /^https?:\/\//.test(rawBase) ? rawBase.replace(/\/+$/, "") : "";
export const apiConfigured = () => API_BASE !== "";

let csrf: string | null = null;
let authHeader: (() => string | undefined) | null = null;
/** Optional: supply an Authorization header from the host app's session layer (for example a short-lived token held by the server-rendered shell). Not persisted. */
export function setAuthHeaderProvider(f: (() => string | undefined) | null) { authHeader = f; }

export interface RequestOptions { query?: Record<string, string | number | undefined>; body?: unknown; signal?: AbortSignal; idempotencyKey?: string }

const qs = (q?: RequestOptions["query"]) => {
  const p = new URLSearchParams();
  Object.entries(q ?? {}).forEach(([k, v]) => { if (v !== undefined && v !== "") p.set(k, String(v)); });
  const s = p.toString();
  return s ? `?${s}` : "";
};

export const newIdempotencyKey = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);

async function send(method: string, path: string, o: RequestOptions): Promise<Response> {
  if (!API_BASE) throw new ApiError("not_connected", "The service is not connected.");
  const headers: Record<string, string> = { Accept: "application/json" };
  if (o.body !== undefined) headers["Content-Type"] = "application/json";
  const a = authHeader?.(); if (a) headers.Authorization = a;
  if (method !== "GET") {
    if (!csrf) {
      try { const r = await fetch(`${API_BASE}/auth/csrf`, { credentials: "include", signal: o.signal }); if (r.ok) csrf = ((await r.json()) as { token?: string }).token ?? null; } catch { /* handled by the main request */ }
    }
    if (csrf) headers["X-CSRF-Token"] = csrf;
    if (o.idempotencyKey) headers["Idempotency-Key"] = o.idempotencyKey;
  }
  try {
    return await fetch(`${API_BASE}${path}${qs(o.query)}`, { method, headers, credentials: "include", body: o.body === undefined ? undefined : JSON.stringify(o.body), signal: o.signal });
  } catch (e) {
    if (e instanceof DOMException && e.name === "AbortError") throw e;
    throw new ApiError("network", "We could not reach the service. Check your connection and try again.");
  }
}

async function fail(r: Response): Promise<never> {
  let b: Partial<ApiErrorBody> = {};
  try { b = (await r.json()) as ApiErrorBody; } catch { /* not JSON */ }
  const e = b.error;
  if (r.status === 401) throw new ApiError("unauthenticated", "Your session has ended. Sign in again.", 401);
  if (r.status === 403) throw new ApiError("forbidden", "You do not have permission to do that.", 403);
  if (r.status === 404) throw new ApiError("not_found", e?.message ?? "Not found.", 404);
  if (r.status === 422 || r.status === 400) throw new ApiError(e?.code ?? "invalid", e?.message ?? "Some details need attention.", r.status, e?.fields);
  if (r.status === 429) throw new ApiError("rate_limited", "Too many requests. Wait a moment and try again.", 429);
  // Server errors never show internals.
  throw new ApiError(e?.code ?? "server", r.status >= 500 ? "Something went wrong on our side. Try again." : (e?.message ?? "The request could not be completed."), r.status, e?.fields);
}

export async function apiRequest<T>(method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE", path: string, o: RequestOptions = {}): Promise<T> {
  const r = await send(method, path, o);
  if (!r.ok) return fail(r);
  if (r.status === 204) return undefined as T;
  try { return (await r.json()) as T; } catch { throw new ApiError("bad_response", "The service sent an unexpected response.", r.status); }
}

/** Downloads a file response (CSV export). Returns the blob and the suggested file name. */
export async function apiDownload(path: string, o: RequestOptions = {}): Promise<{ blob: Blob; filename: string }> {
  const r = await send("GET", path, o);
  if (!r.ok) return fail(r);
  const m = /filename="?([^";]+)"?/.exec(r.headers.get("Content-Disposition") ?? "");
  return { blob: await r.blob(), filename: m?.[1] ?? "export.csv" };
}

/** Uploads one file as multipart/form-data. No Content-Type header is set so the browser adds the boundary. */
export async function apiUpload<T>(path: string, file: File, purpose: string, signal?: AbortSignal): Promise<T> {
  if (!API_BASE) throw new ApiError("not_connected", "The service is not connected.");
  const fd = new FormData(); fd.append("file", file); fd.append("purpose", purpose);
  const headers: Record<string, string> = { Accept: "application/json" };
  const a = authHeader?.(); if (a) headers.Authorization = a;
  if (!csrf) { try { const r = await fetch(`${API_BASE}/auth/csrf`, { credentials: "include", signal }); if (r.ok) csrf = ((await r.json()) as { token?: string }).token ?? null; } catch { /* main request reports */ } }
  if (csrf) headers["X-CSRF-Token"] = csrf;
  let r: Response;
  try { r = await fetch(`${API_BASE}${path}`, { method: "POST", headers, credentials: "include", body: fd, signal }); }
  catch (e) { if (e instanceof DOMException && e.name === "AbortError") throw e; throw new ApiError("network", "We could not reach the service. Check your connection and try again."); }
  if (!r.ok) return fail(r);
  try { return (await r.json()) as T; } catch { throw new ApiError("bad_response", "The service sent an unexpected response.", r.status); }
}
