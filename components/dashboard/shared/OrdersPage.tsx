"use client";
import Link from "next/link";
import { DashTitle, Stat, StatGrid, Card } from "../ui";
import { dashHref, type DashRole } from "../nav";
import { AccountDetail, AccountList, tile, useAccountSummary } from "../account/Account";
import { LinkButton } from "@/components/ui/primitives";

/** Orders list (with the seller fulfilment tiles) and the order page. Orders come from GET /me/orders. */
export function OrdersPage({ role, rest }: { role: DashRole; rest: string[] }) {
  const buyer = role === "buyer";
  const sum = useAccountSummary().data;
  const id = rest[0];
  if (id) {
    return (
      <AccountDetail role={role} resource="orders" reference={decodeURIComponent(id)} variant={buyer ? "buying" : "selling"}
        extra={(o) => buyer && (o.status === "delivered" || o.status === "completed") ? (
          <Card title="Something wrong?">
            <p className="text-sm text-muted">Report a problem within 5 days of delivery. Your payment stays protected by Tòrkárà Shield while a dispute is open.</p>
            <div className="mt-3"><Link className="btn bl sm" href={`${dashHref(role, "resolution/report")}?order=${encodeURIComponent(o.reference)}`}>Report a problem</Link></div>
          </Card>
        ) : null} />
    );
  }
  return (
    <>
      <DashTitle>{role === "distributor" ? "Bulk orders" : "Orders"}</DashTitle>
      <div className="space-y-4">
        {!buyer && (
          <StatGrid>
            <Stat label="New orders to process" value={tile(sum, "newOrders")} />
            <Stat label="Ready for GIGL pickup" value={tile(sum, "readyForPickup")} />
            <Stat label="With GIG Logistics" value={tile(sum, "withCourier")} />
            <Stat label="Delivered" value={tile(sum, "delivered")} />
          </StatGrid>
        )}
        <AccountList role={role} resource="orders" variant={buyer ? "buying" : "selling"} fixedFilters={{ side: buyer ? "buying" : "selling" }} toolbar={buyer ? <LinkButton href="/search">Browse parts</LinkButton> : undefined} />
      </div>
    </>
  );
}
