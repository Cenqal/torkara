"use client";
import Link from "next/link";
import { dashHref, type DashRole } from "../nav";
import { WalletCard } from "../WalletCard";
import { Card, DashTitle } from "../ui";
import { AccountList } from "../account/Account";
import { AdminForm, money, type FormField } from "../admin/kit";
import { useWallet } from "@/lib/account/hooks";
import { walletService } from "@/lib/account/services";

const DEPOSIT: readonly FormField[] = [
  { name: "method", label: "Method", type: "select", required: true, options: [["card", "Card"], ["bank_transfer", "Bank transfer"], ["ussd", "USSD"]] },
  { name: "amount", label: "Amount (NGN)", type: "number", required: true, min: 100 },
];

/** Wallet: balance, deposits and withdrawals. Every figure comes from GET /me/wallet; the balance changes only when the server says so. */
export function WalletPage({ role }: { role: DashRole }) {
  const buyer = role === "buyer";
  const w = useWallet();
  const info = w.data;
  const accounts = info?.bankAccounts ?? [];
  const withdraw: readonly FormField[] = [
    { name: "account", label: "Saved account", type: "select", required: true, options: accounts.map((a) => [a.reference, `${a.bankName} · ${a.accountMasked}`] as const) },
    { name: "amount", label: "Amount (NGN)", type: "number", required: true, min: 100, check: (v) => (info && Number(v) > info.balance.amount ? "That is more than your available balance." : "") },
    { name: "pin", label: "Wallet PIN", type: "password", required: true, maxLength: 4, check: (v) => (/^\d{4}$/.test(v) ? "" : "Enter your 4-digit PIN.") },
  ];
  return (
    <>
      <DashTitle>Wallet</DashTitle>
      <div className="grid gap-5 lg:max-w-3xl">
        <WalletCard role={role} available={info?.balance.amount} actions={info?.walletId ? <p className="text-sm" style={{ opacity: 0.9 }}>Wallet ID: <b>{info.walletId}</b></p> : <span />} />
      </div>
      {w.state === "ready" && info && !info.pinSet && (
        <p className="mt-4 rounded-xl bg-[#FFF7DC] p-3 text-sm text-[#0B1B4D]">Set up your wallet PIN before you withdraw. <Link className="font-extrabold text-brand" href={dashHref(role, "wallet/setup")}>Set up your wallet</Link></p>
      )}
      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Card title="Transactions"><AccountList role={role} resource="wallet-activity" bare /></Card>
        <div className="space-y-5">
          <Card title="Deposit money">
            <AdminForm fields={DEPOSIT} grid="" submitLabel="Deposit" onSubmit={async (v) => {
              const r = await walletService.deposit(Number(v.amount), v.method!);
              if (r.checkoutUrl) window.location.assign(r.checkoutUrl);
              return { message: "Opening the payment page." };
            }} />
            <p className="mt-2 text-xs text-muted">Funds appear once the payment is confirmed.</p>
          </Card>
          <Card title="Withdraw funds">
            {accounts.length === 0 ? (
              <p className="mt-2 rounded-xl bg-[#FFF7DC] p-3 text-sm text-[#0B1B4D]">No saved account yet. <Link className="font-extrabold text-brand" href={dashHref(role, "settings/payments")}>Add one in Settings</Link> (max {info?.maxBankAccounts ?? 2}).</p>
            ) : (
              <AdminForm fields={withdraw} grid="" tone="outline" submitLabel="Withdraw" resetOnSuccess onSubmit={async (v) => {
                const r = await walletService.withdraw(Number(v.amount), v.account!, v.pin!);
                w.reload();
                return { message: r.message ?? (r.outcome === "awaiting_approval" ? "Your withdrawal is awaiting approval." : "Withdrawal requested.") };
              }} />
            )}
            {info && <p className="mt-2 text-xs text-muted">Available: {money(info.balance)}</p>}
          </Card>
        </div>
      </div>
    </>
  );
}
