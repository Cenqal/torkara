"use client";
import Link from "next/link";
import { useState } from "react";
import { dashHref, type DashRole } from "../nav";
import { AdminForm, ErrorBlock, Skeleton, errorText, type FormField } from "../admin/kit";
import { useLoader } from "@/lib/admin/hooks";
import { useWallet } from "@/lib/account/hooks";
import { accountService, profileService, walletService } from "@/lib/account/services";
import { useToast } from "@/components/ui/Toast";

export function NinForm() {
  const f: FormField[] = [{ name: "nin", label: "NIN (11 digits)", required: true, maxLength: 11, placeholder: "00000000000", check: (v) => (/^\d{11}$/.test(v) ? "" : "Your NIN has 11 digits.") }];
  return <AdminForm fields={f} grid="" submitLabel="Verify NIN" resetOnSuccess onSubmit={async (v) => { const r = await profileService.submitNin(v.nin!); return { message: r.message ?? "Sent for verification." }; }} />;
}

export function PasswordForm() {
  const f: FormField[] = [
    { name: "current", label: "Current password", type: "password", required: true },
    { name: "next", label: "New password", type: "password", required: true, check: (v) => (v.length < 10 ? "Use at least 10 characters." : "") },
    { name: "again", label: "Repeat new password", type: "password", required: true, check: (v, a) => (v !== a.next ? "The passwords do not match." : "") },
  ];
  return <AdminForm fields={f} grid="" tone="outline" submitLabel="Change password" resetOnSuccess onSubmit={async (v) => { await profileService.changePassword(v.current!, v.next!); return { message: "Password changed." }; }} />;
}

const four = (v: string) => (/^\d{4}$/.test(v) ? "" : "Enter your 4-digit PIN.");
const PIN_FIELDS: FormField[] = [
  { name: "current", label: "Current PIN", type: "pin", required: true, check: four },
  { name: "next", label: "New PIN", type: "pin", required: true, check: four },
  { name: "again", label: "Confirm new PIN", type: "pin", required: true, check: (v, a) => four(v) || (v !== a.next ? "The two PINs do not match." : "") },
];

/** Withdrawal accounts (max 2, masked by the server) and the wallet PIN status. */
export function PaymentsSection({ role }: { role: DashRole }) {
  const w = useWallet();
  const toast = useToast();
  const list = w.data?.bankAccounts ?? [];
  const max = w.data?.maxBankAccounts ?? 2;
  const f: FormField[] = [
    { name: "bankName", label: "Bank", required: true },
    { name: "accountNumber", label: "Account number", required: true, maxLength: 10, check: (v) => (/^\d{10}$/.test(v) ? "" : "Enter the 10-digit account number.") },
    { name: "holderName", label: "Account holder name", required: true },
    { name: "pin", label: "Wallet PIN", type: "pin", required: true, check: (v) => (/^\d{4}$/.test(v) ? "" : "Enter your 4-digit PIN.") },
  ];
  const remove = async (ref: string) => {
    try { await accountService("bank-accounts").remove(ref); w.reload(); toast.success("Account removed."); } catch (e) { toast.error(errorText(e)); }
  };
  return (
    <div>
      <h3 className="font-display text-base font-bold">Withdrawal accounts</h3>
      <p className="mb-3 text-sm text-muted">Save up to {max} accounts. You pick one in your wallet when you withdraw. <b>{w.data ? `${list.length} of ${max} used` : "—"}</b></p>
      {w.state === "loading" ? <Skeleton rows={2} /> : w.state === "error" ? <ErrorBlock text={errorText(w.error)} onRetry={w.reload} /> : (
        <>
          {list.length > 0 && (
            <ul className="mb-3 divide-y divide-line rounded-xl border border-line">
              {list.map((a) => <li key={a.reference} className="flex items-center justify-between gap-3 p-3 text-sm"><span><b className="block">{a.bankName} · {a.accountMasked}</b><span className="text-muted">{a.holderName}</span></span><button type="button" className="font-bold text-spark" onClick={() => void remove(a.reference)}>Remove</button></li>)}
            </ul>
          )}
          {list.length < max && (
            <div className="rounded-xl border-2 border-dashed border-brand p-4">
              <b>Add an account</b>
              {w.data && !w.data.pinSet ? <p className="mt-2 text-sm text-muted">Set up your wallet PIN first.</p> : (
                <AdminForm fields={f} grid="" submitLabel="Save account" resetOnSuccess onSubmit={async (v) => { await accountService("bank-accounts").create({ bankName: v.bankName, accountNumber: v.accountNumber, holderName: v.holderName, pin: v.pin }); w.reload(); return { message: "Account saved." }; }} />
              )}
            </div>
          )}
        </>
      )}
      <h3 className="mt-6 font-display text-base font-bold">Wallet PIN</h3>
      <p className="text-sm text-muted">Your 4-digit PIN approves every withdrawal and wallet purchase. <span className="chip">{w.data ? (w.data.pinSet ? "Set" : "Not set") : "—"}</span></p>
      {w.data && !w.data.pinSet && <Link href={dashHref(role, "wallet/setup")} className="btn bs mt-3">Set up your wallet PIN</Link>}
      {w.data?.pinSet && <AdminForm fields={PIN_FIELDS} grid="" submitLabel="Change PIN" resetOnSuccess onSubmit={async (v) => { await walletService.changePin(v.current!, v.next!); return { message: "PIN changed." }; }} />}
    </div>
  );
}

const ITEMS: Record<string, [string, string, string?][]> = {
  buyer: [["orders", "Order updates", "Shipping and delivery"], ["offers", "Offers and counters", "When a seller replies to your offer"], ["messages", "Messages"], ["wallet", "Wallet activity", "Deposits and withdrawals"]],
  merchant: [["orders", "New orders"], ["offers", "Offers to answer"], ["messages", "Messages"], ["reviews", "Reviews", "When a buyer rates you"], ["wallet", "Wallet activity", "Payouts and withdrawals"]],
  distributor: [["orders", "New orders"], ["offers", "Quote requests"], ["messages", "Messages"], ["reviews", "Reviews", "When a buyer rates you"], ["wallet", "Wallet activity", "Payouts and withdrawals"]],
};

/** Real switches: the saved state is read from the server and only changes after the server accepts the save. */
export function NotificationPrefs({ role }: { role: DashRole }) {
  const p = useLoader((s) => profileService.getPreferences(s), []);
  const [draft, setDraft] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);
  const toast = useToast();
  if (p.state === "loading") return <Skeleton rows={3} />;
  if (p.state === "error") return <ErrorBlock text={errorText(p.error)} onRetry={p.reload} />;
  if (p.state === "unconnected") return <p className="text-sm text-muted">Notification settings are not available yet.</p>;
  const val = (k: string) => draft[k] ?? p.data?.[k] ?? false;
  const save = async () => {
    setBusy(true);
    try { await profileService.savePreferences({ ...p.data, ...draft }); setDraft({}); p.reload(); toast.success("Saved."); } catch (e) { toast.error(errorText(e, "Not saved.")); }
    setBusy(false);
  };
  return (
    <div>
      <div className="divide-y divide-line">
        {(ITEMS[role] ?? ITEMS.buyer!).map(([k, t, d]) => (
          <label key={k} className="flex cursor-pointer items-center justify-between gap-4 py-3">
            <span className="min-w-0"><b className="block text-sm">{t}</b>{d && <span className="text-xs text-muted">{d}</span>}</span>
            <input type="checkbox" className="h-5 w-5 accent-[#275EED]" checked={val(k)} onChange={(e) => setDraft({ ...draft, [k]: e.target.checked })} aria-label={t} />
          </label>
        ))}
      </div>
      <button type="button" className="btn bs mt-3" disabled={busy || Object.keys(draft).length === 0} onClick={() => void save()}>{busy ? "Saving…" : "Save"}</button>
    </div>
  );
}

export { walletService };
