"use client";
import { useLoader, type Loaded } from "@/lib/admin/hooks";
import { accountService, reviewsSummaryService, summaryService, walletService } from "./services";
import type { AccountKey, AccountRecords, AccountSummary, DetailResponse, ListQuery, ListResponse, ReviewsSummary, WalletInfo } from "./types";

export function useAccountList<K extends AccountKey>(key: K, q: ListQuery): Loaded<ListResponse<AccountRecords[K]>> {
  return useLoader((signal) => accountService(key).list(q, signal), [key, q.search, q.tab, JSON.stringify(q.filters ?? {}), q.sort, q.dir, q.page, q.pageSize]);
}
export function useAccountDetail<K extends AccountKey>(key: K, reference: string): Loaded<DetailResponse<AccountRecords[K]>> {
  return useLoader((signal) => accountService(key).detail(reference, signal), [key, reference]);
}
export const useAccountSummaryLoader = (): Loaded<AccountSummary> => useLoader((s) => summaryService.get(s), []);
export const useWallet = (): Loaded<WalletInfo> => useLoader((s) => walletService.get(s), []);
export const useReviewsSummary = (): Loaded<ReviewsSummary> => useLoader((s) => reviewsSummaryService.get(s), []);
