import Link from "next/link";
import { dashHref, type DashRole } from "../nav";
import { Card, DashTitle, DataTable, Field, SelectField, PendingButton } from "../ui";
import { formatMoney } from "@/lib/format";

/** Wallet overview. Balances are 0 until the wallet service is connected; no figures are invented. */
export function WalletPage({ role }: { role: DashRole }) {
  const buyer = role === "buyer";
  return (
    <>
      <DashTitle>Wallet</DashTitle>
      <div className="grid gap-5 md:grid-cols-[1.3fr_1fr]">
        <div className={`flex flex-col justify-between gap-6 rounded-[28px] p-5 text-white sm:p-7 ${role === "distributor" ? "bg-navy" : "bg-brand"}`}>
          <div className="min-w-0">
            <p className="text-white/90">Tòrkárà Wallet · Available</p>
            <p className="mt-1 break-words font-display text-[2.25rem] font-extrabold leading-tight sm:text-5xl">{formatMoney(0)}</p>
            {!buyer && <p className="mt-1 font-bold">+ {formatMoney(0)} pending</p>}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:max-w-sm">
            <PendingButton className="w-full justify-center">Deposit</PendingButton>
            <button type="button" disabled className="btn bl w-full justify-center opacity-60">Withdraw</button>
          </div>
        </div>
        {buyer ? (
          <Card title="Recent wallet activity"><p className="border-t border-line py-2 text-sm text-muted">No activity yet.</p></Card>
        ) : (
          <Card title="Pending balance">
            <p className="text-sm text-muted">Released after the buyer confirms fitment, or 5 days after delivery.</p>
            <p className="mt-2 text-sm text-muted">Nothing pending.</p>
          </Card>
        )}
      </div>
      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Card title="Transactions">
          <DataTable columns={["Activity", "Status", "Amount"]} min={420} empty={{ icon: "receipt", title: "No activity yet", text: "Deposits, payments, refunds and withdrawals appear here." }} />
        </Card>
        <div className="space-y-5">
          <Card title="Deposit money">
            <SelectField label="Method" options={["Card", "Bank transfer", "USSD"]} />
            <Field label="Amount" type="number" placeholder="0" />
            <p className="mt-2 text-xs text-muted">Funds appear once the payment is confirmed. Others can send money to your wallet ID, shown here when your wallet is set up.</p>
            <PendingButton className="mt-3">Deposit</PendingButton>
          </Card>
          <Card title="Withdraw funds">
            <p className="mt-2 rounded-xl bg-[#FFF7DC] p-3 text-sm text-[#0B1B4D]">No saved account yet. <Link className="font-extrabold text-brand" href={dashHref(role, "settings/payments")}>Add one in Settings</Link> (max 2).</p>
            <p className="mt-1 text-xs text-muted">Saved accounts only (max 2).</p>
            <Field label="Amount" type="number" placeholder="0" />
            <p className="mt-3 rounded-xl bg-[#FFF7DC] p-3 text-sm text-[#0B1B4D]">Set up your wallet PIN first. <Link className="font-extrabold text-brand" href={dashHref(role, "wallet/setup")}>Set up your wallet</Link></p>
            <PendingButton tone="outline" className="mt-3">Withdraw</PendingButton>
          </Card>
        </div>
      </div>
    </>
  );
}
