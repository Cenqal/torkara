"use client";
import { useState } from "react";
import { Card, DashTitle, Stat, StatGrid } from "../../ui";
import { AccountList, tile, tileMoney, useAccountSummary } from "../../account/Account";
import { AdminForm, type FormField } from "../../admin/kit";
import { accountService } from "@/lib/account/services";

const FIELDS: readonly FormField[] = [
  { name: "email", label: "Business email", type: "email", required: true, placeholder: "dealer@company.com" },
];

export function DistributorDealers() {
  const sum = useAccountSummary().data;
  const [n, setN] = useState(0);
  return (
    <>
      <DashTitle sub="Distributor · gold tick">Dealer accounts</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="Dealers" value={tile(sum, "dealers")} /><Stat label="Pending invites" value={tile(sum, "dealerInvites")} /><Stat label="Orders this month" value={tile(sum, "dealerOrders")} /><Stat label="Trade volume" value={tileMoney(sum, "tradeVolume")} /></StatGrid></div>
      <div className="grid items-start gap-5 lg:grid-cols-[1.8fr_1fr]">
        <div className="min-w-0"><AccountList key={n} role="distributor" resource="dealers" /></div>
        <Card title="Invite a dealer">
          <AdminForm fields={FIELDS} grid="" submitLabel="Send invite" resetOnSuccess onSubmit={async (v) => { await accountService("dealers").create({ email: v.email }); setN((x) => x + 1); return { message: "Invite sent." }; }} />
          <p className="mt-2 text-xs text-muted">An invite does not verify a dealer or give trade prices. Tòrkárà verifies each dealer and sets their price tier.</p>
        </Card>
      </div>
    </>
  );
}
