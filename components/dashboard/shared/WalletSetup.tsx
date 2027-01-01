"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { dashHref, type DashRole } from "../nav";
import { AdminForm, type FormField } from "../admin/kit";
import { walletService } from "@/lib/account/services";

const FIELDS: readonly FormField[] = [
  { name: "pin", label: "Choose a 4-digit PIN", type: "password", required: true, maxLength: 4, check: (v) => (/^\d{4}$/.test(v) ? "" : "Use exactly 4 digits.") },
  { name: "pin2", label: "Re-enter your PIN", type: "password", required: true, maxLength: 4, check: (v, all) => (v !== all.pin ? "The two PINs do not match." : "") },
  { name: "bankName", label: "Bank (optional)", placeholder: "For example, Access Bank" },
  { name: "accountNumber", label: "Account number (optional)", maxLength: 20, check: (v) => (v && !/^\d{10}$/.test(v) ? "Enter the 10-digit account number." : "") },
  { name: "holderName", label: "Account holder name (optional)", check: (v, all) => ((all.bankName || all.accountNumber) && !v ? "Enter the account holder name." : "") },
];

/** Wallet setup: a PIN and, optionally, a withdrawal account. The server hashes the PIN; the browser never stores it. */
export function WalletSetup({ role }: { role: DashRole }) {
  const router = useRouter();
  const [done, setDone] = useState(false);
  return (
    <>
      <h1 className="mb-5 font-display text-3xl font-extrabold">Set up your wallet</h1>
      <div className="pn mx-auto max-w-xl !p-6">
        <p className="text-muted">The PIN approves every withdrawal and wallet purchase. You can save up to 2 withdrawal accounts and manage them in Settings.</p>
        <AdminForm fields={FIELDS} grid="" submitLabel="Finish wallet setup" onSubmit={async (v) => {
          await walletService.setup(v.pin!, v.accountNumber ? { bankName: v.bankName ?? "", accountNumber: v.accountNumber, holderName: v.holderName ?? "" } : undefined);
          setDone(true);
          router.push(dashHref(role, "wallet"));
          return { message: "Wallet set up." };
        }} />
        {done && <p className="mt-3 text-sm text-muted">Done.</p>}
      </div>
    </>
  );
}
