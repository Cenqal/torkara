import { formatMoney } from "@/lib/format";
import { Card, DashTitle, DataTable, Field, PendingButton, SelectField, Stat, StatGrid } from "../../ui";

export function DistributorDealers() {
  return (
    <>
      <DashTitle sub="Distributor · gold tick" actions={<PendingButton tone="outline" small>Export list</PendingButton>}>Dealer accounts</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="Dealers" value="0" /><Stat label="Pending invites" value="0" /><Stat label="Orders this month" value="0" /><Stat label="Trade volume" value={formatMoney(0)} /></StatGrid></div>
      <div className="grid items-start gap-5 lg:grid-cols-[1.8fr_1fr]">
        <Card><DataTable columns={["Dealer", "Tier", "Credit limit", "Status", ""]} min={560} empty={{ icon: "users", title: "No dealers yet", text: "Invite businesses to buy from you at trade prices." }} /></Card>
        <Card title="Invite a dealer">
          <Field label="Business email" type="email" placeholder="dealer@company.com" />
          <SelectField label="Price tier" options={["Tier 1", "Tier 2", "Tier 3"]} />
          <PendingButton className="mt-4">Send invite</PendingButton>
          <p className="mt-2 text-xs text-muted">Dealers buy at trade prices and pay from their Tòrkárà Wallet.</p>
        </Card>
      </div>
    </>
  );
}
