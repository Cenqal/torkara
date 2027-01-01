"use client";
import { DashTitle, Stat, StatGrid } from "../../ui";
import { AccountDetail, AccountList, tile, useAccountSummary } from "../../account/Account";
import type { DashRole } from "../../nav";

/** Disputes and return requests on the seller's orders (GET /me/disputes, /me/returns). Detail: disputes/<reference>. */
export function SellerDisputes({ role, rest }: { role: DashRole; rest: string[] }) {
  const sum = useAccountSummary().data;
  if (rest[0]) return <AccountDetail role={role} resource="disputes" reference={decodeURIComponent(rest[0])} />;
  return (
    <>
      <DashTitle sub="Disputes and return requests on your orders">Disputes</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="Needs your response" value={tile(sum, "disputesNeedResponse")} /><Stat label="Under review" value={tile(sum, "disputesUnderReview")} /><Stat label="Resolved" value={tile(sum, "disputesResolved")} /><Stat label="All disputes" value={tile(sum, "disputesAll")} /></StatGrid></div>
      <div className="space-y-6">
        <AccountList role={role} resource="disputes" />
        <section><h2 className="mb-3 font-display text-xl font-extrabold">Return requests</h2><AccountList role={role} resource="returns" /></section>
      </div>
    </>
  );
}
