"use client";
import { formatMoney } from "@/lib/format";
import { createContext, useContext, type ReactNode } from "react";
import type { Loaded } from "@/lib/admin/hooks";
import { useAccountDetail, useAccountList, useAccountSummaryLoader } from "@/lib/account/hooks";
import { accountService } from "@/lib/account/services";
import type { AccountKey, AccountRecords, AccountSummary } from "@/lib/account/types";
import { dashHref, type DashRole } from "../nav";
import type { ResourceDef } from "../admin/def";
import { ListView } from "../admin/ListView";
import { RecordView } from "../admin/RecordView";
import { ACCOUNT_DEFS, accountSection, type Variant } from "./defs";

const defFor = <K extends AccountKey>(key: K, role: DashRole, variant?: Variant) => (ACCOUNT_DEFS[key] as (r: DashRole, v?: Variant) => ResourceDef<AccountRecords[K]>)(role, variant);
export const accountHref = (role: DashRole, key: AccountKey, reference: string) => dashHref(role, `${accountSection(key, role)}/${encodeURIComponent(reference)}`);

/** A list of the signed-in account's own records: GET /me/{resource}. The server scopes it to the session. */
export function AccountList<K extends AccountKey>({ role, resource, variant, initialTab, fixedFilters, bare, toolbar }: { role: DashRole; resource: K; variant?: Variant; initialTab?: string; fixedFilters?: Record<string, string>; bare?: boolean; toolbar?: ReactNode }) {
  const def = defFor(resource, role, variant);
  return <ListView def={def} useData={(q) => useAccountList(resource, q)} detailHref={(r) => accountHref(role, resource, r)} initialTab={initialTab} fixedFilters={fixedFilters} bare={bare} toolbar={toolbar} />;
}

/** One of the account's own records: GET /me/{resource}/{reference}, with the actions the server allows in its current state. */
export function AccountDetail<K extends AccountKey>({ role, resource, reference, variant, extra }: { role: DashRole; resource: K; reference: string; variant?: Variant; extra?: (r: AccountRecords[K], reload: () => void) => ReactNode }) {
  const def = defFor(resource, role, variant);
  return (
    <RecordView def={def} reference={reference} useData={() => useAccountDetail(resource, reference)} act={(a, b) => accountService(resource).act(reference, a, b)}
      back={{ href: dashHref(role, accountSection(resource, role)), label: `Back to ${def.label.toLowerCase()}s` }} extra={extra} />
  );
}

/* One summary for the Overview, sidebar and page tiles. */
const C = createContext<Loaded<AccountSummary> | null>(null);
export function AccountSummaryProvider({ children }: { children: ReactNode }) {
  return <C.Provider value={useAccountSummaryLoader()}>{children}</C.Provider>;
}
const none: Loaded<AccountSummary> = { state: "unconnected", data: null, error: null, reload: () => {} };
export const useAccountSummary = () => useContext(C) ?? none;
/** A tile number from summary.tiles: the number when known, an em dash when unknown (never an invented zero). */
export const tile = (s: AccountSummary | null, key: string) => (s && s.tiles[key] !== undefined ? String(s.tiles[key]) : "—");
/** Like tile(), for amounts in naira. */
export const tileMoney = (s: AccountSummary | null, key: string) => (s && s.tiles[key] !== undefined ? formatMoney(s.tiles[key]!) : "—");
