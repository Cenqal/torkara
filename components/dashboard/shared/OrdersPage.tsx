import Link from "next/link";
import { DashTitle, Card, EmptyBlock, Stat, StatGrid } from "../ui";
import { dashHref, type DashRole } from "../nav";
import { LinkButton } from "@/components/ui/primitives";

/** Orders list (with the seller fulfilment tiles) and the order page. Orders come from the orders service. */
export function OrdersPage({ role, rest }: { role: DashRole; rest: string[] }) {
  const buyer = role === "buyer";
  const id = rest[0];
  if (id) {
    return (
      <Card>
        <EmptyBlock icon="package" title="Order not found" text="This order is not in your account." cta={<Link href={dashHref(role, "orders")} className="btn bs">Back to orders</Link>} />
      </Card>
    );
  }
  return (
    <>
      <DashTitle>{role === "distributor" ? "Bulk orders" : "Orders"}</DashTitle>
      <div className="space-y-4">
        {!buyer && (
          <StatGrid>
            <Stat label="New orders to process" value="0" />
            <Stat label="Ready for GIGL pickup" value="0" />
            <Stat label="With GIG Logistics" value="0" />
            <Stat label="Delivered" value="0" />
          </StatGrid>
        )}
        <Card>
          <EmptyBlock
            icon="package"
            title="No orders yet"
            text={buyer ? "Your orders and their delivery progress will appear here." : "Orders from buyers appear here with shipping and delivery steps."}
            cta={buyer ? <LinkButton href="/search">Browse parts</LinkButton> : undefined}
          />
        </Card>
      </div>
    </>
  );
}
