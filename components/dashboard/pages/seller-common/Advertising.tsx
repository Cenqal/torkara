"use client";
import Link from "next/link";
import { Card, DashTitle, Stat, StatGrid } from "../../ui";
import { AccountList, tile, tileMoney, useAccountSummary } from "../../account/Account";
import type { DashRole } from "../../nav";
import { dashHref } from "../../nav";

export function SellerAdvertising({ role }: { role: DashRole }) {
  const sum = useAccountSummary().data;
  return (
    <>
      <DashTitle sub={role === "distributor" ? "Distributor · gold tick" : "Merchant · blue tick"} actions={<Link className="btn bs sm" href="/advertise">New campaign</Link>}>Tòrkárà Spotlight</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="Campaigns" value={tile(sum, "adsAll")} /><Stat label="Live" value={tile(sum, "adsLive")} /><Stat label="Waiting" value={tile(sum, "adsWaiting")} /><Stat label="Spent" value={tileMoney(sum, "adsSpent")} /></StatGrid></div>
      <AccountList role={role} resource="seller-ads" initialTab="live" />
      <Card title="Promotions" className="mt-5">
        <p className="text-sm text-muted">Coupons and platform promotions are run by Tòrkárà. When a promotion covers your parts, you will be told here and in <Link className="font-bold text-brand" href={dashHref(role, "notifications")}>Notifications</Link>.</p>
      </Card>
    </>
  );
}
