"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { PinBoxes } from "@/components/ui/PinBoxes";
import { errorText } from "../admin/kit";
import { dashHref, type DashRole } from "../nav";
import { Field, SelectField } from "../ui";
import { walletService } from "@/lib/account/services";

/**
 * Three-step wallet setup: PIN, confirm PIN, optional withdrawal account. The PIN goes to the server over POST /me/wallet/setup
 * (hashed there) and is never stored in the browser. Nothing is shown as done until the server accepts it.
 */
export function WalletSetup({ role }: { role: DashRole }) {
  const router = useRouter();
  const [i, setI] = useState(0);
  const [pin, setPin] = useState("");
  const [pin2, setPin2] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const steps = [
    { t: "Create your wallet PIN", d: "Four digits you will remember. This PIN approves every withdrawal and wallet purchase.", b: <div className="mt-3"><span className="text-sm text-muted">Choose a 4-digit PIN</span><PinBoxes label="Choose a 4-digit PIN" value={pin} onChange={setPin} /></div> },
    { t: "Confirm your PIN", d: "Enter the same four digits again.", b: <div className="mt-3"><span className="text-sm text-muted">Re-enter your PIN</span><PinBoxes label="Re-enter your PIN" value={pin2} onChange={setPin2} /></div> },
    {
      t: "Add a withdrawal account",
      d: "Optional now. You can save up to 2 accounts and manage them in Settings.",
      b: (
        <>
          <SelectField label="Bank" name="bankName" options={["", "Access Bank", "GTBank", "Zenith Bank", "First Bank", "UBA"]} />
          <Field label="Account number" name="accountNumber" />
          <Field label="Account holder name" name="holderName" />
        </>
      ),
    },
  ] as const;
  const s = steps[i]!;
  const next = () => {
    setErr("");
    if (i === 0 && !/^\d{4}$/.test(pin)) return setErr("Enter four digits.");
    if (i === 1 && pin2 !== pin) return setErr("The two PINs do not match.");
    setI(i + 1);
  };
  const finish = async (form: HTMLFormElement) => {
    const d = new FormData(form);
    const bank = String(d.get("bankName") ?? ""), num = String(d.get("accountNumber") ?? "").trim(), holder = String(d.get("holderName") ?? "").trim();
    const any = bank || num || holder;
    if (any && (!bank || !/^\d{10}$/.test(num) || !holder)) return setErr("Choose the bank, enter the 10-digit account number and the holder name, or leave all three empty.");
    setErr(""); setBusy(true);
    try {
      await walletService.setup(pin, any ? { bankName: bank, accountNumber: num, holderName: holder } : undefined);
      router.push(dashHref(role, "wallet"));
    } catch (e) { setErr(errorText(e, "Your wallet was not set up. Nothing was changed.")); }
    setBusy(false);
  };
  return (
    <>
      <h1 className="mb-5 font-display text-3xl font-extrabold">Set up your wallet</h1>
      <form className="pn mx-auto max-w-xl !p-6" onSubmit={(e) => { e.preventDefault(); if (i < 2) next(); else void finish(e.currentTarget); }}>
        <p className="text-sm text-muted">Wallet setup · Step {i + 1} of 3</p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-tint"><div className="h-full bg-brand" style={{ width: `${((i + 1) / 3) * 100}%` }} /></div>
        <h2 className="mb-1 mt-6 font-display text-2xl font-extrabold">{s.t}</h2>
        <p className="mb-3 text-muted">{s.d}</p>
        {s.b}
        {err && <p className="ferr mt-3" role="alert">{err}</p>}
        <div className="mt-7 flex justify-between">
          <button type="button" className="btn bl" disabled={i === 0 || busy} onClick={() => { setErr(""); setI((n) => Math.max(0, n - 1)); }}>Back</button>
          {i < 2 ? <button type="submit" className="btn bs">Continue</button> : <button type="submit" className="btn bs" disabled={busy}>{busy ? "Saving…" : "Finish wallet setup"}</button>}
        </div>
      </form>
    </>
  );
}
