"use client";
import Link from "next/link";
import { Card, DashTitle, Stat, StatGrid } from "../ui";
import { ROLE_LABEL, type DashRole } from "../nav";
import { AccountDetail, AccountList, tile, useAccountSummary } from "../account/Account";
import { AdminForm, type FormField } from "../admin/kit";
import { offerRulesService } from "@/lib/account/services";
import { money } from "../admin/kit";

const RULES: readonly FormField[] = [
  { name: "autoAcceptAtOrAbove", label: "Auto-accept offers at or above (NGN)", type: "number", min: 1, placeholder: "No limit", check: (v, all) => (all.autoDeclineBelow && Number(all.autoDeclineBelow) > Number(v) ? "Must be higher than the auto-decline amount." : "") },
  { name: "autoDeclineBelow", label: "Auto-decline offers below (NGN)", type: "number", min: 1, placeholder: "No limit" },
];

/** Offers: buyer "My offers", merchant "Offers" and distributor "Quotes and offers". Offers come from GET /me/offers. */
export function OffersPage({ role, rest = [] }: { role: DashRole; rest?: string[] }) {
  const sum = useAccountSummary().data;
  if (rest[0]) return <AccountDetail role={role} resource="offers" reference={decodeURIComponent(rest[0])} />;
  if (role === "buyer") {
    return (
      <>
        <DashTitle sub={ROLE_LABEL.buyer} actions={<Link href="/offers" className="btn bl sm">Browse negotiable parts</Link>}>My offers</DashTitle>
        <div className="mb-6"><StatGrid><Stat label="Open offers" value={tile(sum, "offersOpen")} /><Stat label="Accepted" value={tile(sum, "offersAccepted")} /><Stat label="Closed" value={tile(sum, "offersClosed")} /><Stat label="Saved so far" value={sum && sum.tiles.offersSaved !== undefined ? money({ amount: sum.tiles.offersSaved, currency: "NGN" }) : "—"} /></StatGrid></div>
        <AccountList role={role} resource="offers" fixedFilters={{ side: "made" }} />
      </>
    );
  }
  const q = role === "distributor";
  return (
    <>
      <DashTitle sub={ROLE_LABEL[role]} actions={<a href="#ar" className="btn bl sm">Offer settings</a>}>{q ? "Quotes and offers" : "Offers"}</DashTitle>
      <div className="mb-5"><AccountList role={role} resource="offers" fixedFilters={{ side: "received" }} /></div>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card title={q ? "Send a quote" : "Counter offer"}><p className="text-sm text-muted">Open an offer above to {q ? "send a quote" : "accept, counter or decline it"}.</p></Card>
        <div id="ar">
          <Card title="Auto-reply rules">
            <p className="text-sm text-muted">Applied to new offers on your parts.</p>
            <AdminForm fields={RULES} grid="" submitLabel="Save rules" onSubmit={(v) => offerRulesService.save({ autoAcceptAtOrAbove: v.autoAcceptAtOrAbove ? Number(v.autoAcceptAtOrAbove) : null, autoDeclineBelow: v.autoDeclineBelow ? Number(v.autoDeclineBelow) : null })} />
          </Card>
        </div>
      </div>
    </>
  );
}
