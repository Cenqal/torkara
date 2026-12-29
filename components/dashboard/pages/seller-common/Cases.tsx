import Link from "next/link";
import { dashHref, type DashRole } from "../../nav";
import { Card, DashTitle, DataTable, EmptyBlock, Stat, StatGrid } from "../../ui";

export function SellerCases({ role, rest }: { role: DashRole; rest: string[] }) {
  if (rest[0]) {
    return <Card><EmptyBlock icon="scale" title="Case not found" text="This case is not on your store." cta={<Link className="btn bs" href={dashHref(role, "cases")}>Back to cases</Link>} /></Card>;
  }
  return (
    <>
      <DashTitle sub="Disputes and return requests on your orders">Cases</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="Needs your response" value="0" /><Stat label="Under review" value="0" /><Stat label="Resolved" value="0" /><Stat label="All cases" value="0" /></StatGrid></div>
      <Card><DataTable columns={["Case", "Order", "Problem", "Status", "Respond by", ""]} min={640} empty={{ icon: "scale", title: "No cases", text: "If a buyer reports a problem with one of your orders, it will appear here." }} /></Card>
    </>
  );
}
