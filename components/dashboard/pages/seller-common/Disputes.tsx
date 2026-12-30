import Link from "next/link";
import { dashHref, type DashRole } from "../../nav";
import { Card, DashTitle, DataTable, EmptyBlock, Stat, StatGrid } from "../../ui";

export function SellerDisputes({ role, rest }: { role: DashRole; rest: string[] }) {
  if (rest[0]) {
    return <Card><EmptyBlock icon="scale" title="Dispute not found" text="This dispute is not on your store." cta={<Link className="btn bs" href={dashHref(role, "disputes")}>Back to disputes</Link>} /></Card>;
  }
  return (
    <>
      <DashTitle sub="Disputes and return requests on your orders">Disputes</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="Needs your response" value="0" /><Stat label="Under review" value="0" /><Stat label="Resolved" value="0" /><Stat label="All disputes" value="0" /></StatGrid></div>
      <Card><DataTable columns={["Dispute", "Order", "Problem", "Status", "Respond by", ""]} min={640} empty={{ icon: "scale", title: "No disputes", }} /></Card>
    </>
  );
}
