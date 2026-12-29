"use client";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Card, DashTitle } from "../../ui";

export function AdminLookup() {
  const [q, setQ] = useState("");
  const [asked, setAsked] = useState("");
  return (
    <>
      <DashTitle sub="Look up any order, payment, refund, return, dispute or review by its Tòrkárà reference.">Reference lookup</DashTitle>
      <form className="mb-5 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); setAsked(q.trim()); }}>
        <input className="fld !mt-0 min-w-0 flex-1" aria-label="Reference" placeholder="TKR-ORD-2026-000001" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
        <button className="btn bs" type="submit">Look up</button>
      </form>
      {asked ? (
        <Card>
          <div className="text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-tint text-brand"><Icon name="search" size={26} /></div>
            <h2 className="font-display text-xl font-extrabold">No record found for “{asked}”</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted">Check the reference and try again. Letter case does not matter. Format: <b>TKR-ORD-2026-000001</b>. Types: ORD order, PAY payment, RFD refund, RET return, DSP dispute, REV review.</p>
          </div>
        </Card>
      ) : (
        <Card>
          <p className="text-sm text-muted">A reference looks like <b>TKR-ORD-2026-000001</b>: TKR, a three-letter type, the year, and six digits. Letter case does not matter.</p>
          <p className="mt-2 text-xs text-muted">Access levels (full admin and support agent) and the audit record of every lookup are enforced by the backend.</p>
        </Card>
      )}
    </>
  );
}
