"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError } from "./api";
import { adminService, settingsService, summaryService } from "./services";
import type { AdminSettings, AdminSummary, DetailResponse, ListQuery, ListResponse, ResourceKey, ResourceRecords } from "./types";

/** loading: request in flight. ready: data arrived. unconnected: no service configured (honest empty state). error: the service failed. */
export type LoadState = "loading" | "ready" | "unconnected" | "error";
export interface Loaded<T> { state: LoadState; data: T | null; error: ApiError | null; reload: () => void }

export function useLoader<T>(fetcher: (signal: AbortSignal) => Promise<T>, deps: readonly unknown[]): Loaded<T> {
  const [s, setS] = useState<{ state: LoadState; data: T | null; error: ApiError | null }>({ state: "loading", data: null, error: null });
  const [n, setN] = useState(0);
  const f = useRef(fetcher); f.current = fetcher;
  useEffect(() => {
    const ac = new AbortController();
    setS((p) => ({ ...p, state: "loading", error: null }));
    f.current(ac.signal).then(
      (data) => setS({ state: "ready", data, error: null }),
      (e: unknown) => {
        if (ac.signal.aborted) return;
        const err = e instanceof ApiError ? e : new ApiError("error", "Something went wrong. Try again.");
        setS({ state: err.notConnected ? "unconnected" : "error", data: null, error: err });
      },
    );
    return () => ac.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, n]);
  return { ...s, reload: useCallback(() => setN((x) => x + 1), []) };
}

/** A list with search, tab, filters, sort and pagination. Pass a stable `query` object per render only through its fields. */
export function useAdminList<K extends ResourceKey>(key: K, q: ListQuery): Loaded<ListResponse<ResourceRecords[K]>> {
  return useLoader((signal) => adminService(key).list(q, signal), [key, q.search, q.tab, JSON.stringify(q.filters ?? {}), q.sort, q.dir, q.page, q.pageSize]);
}
export function useAdminDetail<K extends ResourceKey>(key: K, reference: string): Loaded<DetailResponse<ResourceRecords[K]>> {
  return useLoader((signal) => adminService(key).detail(reference, signal), [key, reference]);
}
export const useAdminSettings = (): Loaded<AdminSettings> => useLoader((signal) => settingsService.get(signal), []);
export const useAdminSummaryLoader = (): Loaded<AdminSummary> => useLoader((signal) => summaryService.get(signal), []);
