"use client";
import { useState } from "react";
import type { DashRole } from "../nav";
import { Field, SelectField, PendingButton } from "../ui";

function PinBox({ label }: { label: string }) {
  return (
    <label className="block text-sm text-muted">
      {label}
      <input className="fld tracking-[0.6em]" type="password" inputMode="numeric" maxLength={4} autoComplete="off" placeholder="••••" aria-label={label} />
    </label>
  );
}

/** Three-step wallet setup. Steps are interactive; nothing is saved until the wallet service is connected. */
export function WalletSetup({ role }: { role: DashRole }) {
  void role;
  const [i, setI] = useState(0);
  const steps = [
    { t: "Create your wallet PIN", d: "Four digits you will remember. This PIN approves every withdrawal and wallet purchase.", b: <PinBox label="Choose a 4-digit PIN" /> },
    { t: "Confirm your PIN", d: "Enter the same four digits again.", b: <PinBox label="Re-enter your PIN" /> },
    {
      t: "Add a withdrawal account",
      d: "Optional now. You can save up to 2 accounts and manage them in Settings.",
      b: (
        <>
          <SelectField label="Bank" options={["", "Access Bank", "GTBank", "Zenith Bank", "First Bank", "UBA"]} />
          <Field label="Account number or IBAN" />
          <Field label="Account holder name" />
        </>
      ),
    },
  ] as const;
  const s = steps[i]!;
  return (
    <>
      <h1 className="mb-5 font-display text-3xl font-extrabold">Set up your wallet</h1>
      <div className="pn mx-auto max-w-xl !p-6">
        <p className="text-sm text-muted">Wallet setup · Step {i + 1} of 3</p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-tint"><div className="h-full bg-brand" style={{ width: `${((i + 1) / 3) * 100}%` }} /></div>
        <h2 className="mb-1 mt-6 font-display text-2xl font-extrabold">{s.t}</h2>
        <p className="mb-3 text-muted">{s.d}</p>
        {s.b}
        <div className="mt-7 flex justify-between">
          <button type="button" className="btn bl" disabled={i === 0} onClick={() => setI((n) => Math.max(0, n - 1))}>Back</button>
          {i < 2 ? <button type="button" className="btn bs" onClick={() => setI((n) => n + 1)}>Continue</button> : <PendingButton>Finish wallet setup</PendingButton>}
        </div>
      </div>
    </>
  );
}
