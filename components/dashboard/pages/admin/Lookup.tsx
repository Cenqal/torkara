"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ApiError } from "@/lib/admin/api";
import { lookupService } from "@/lib/admin/services";
import { dashHref } from "../../nav";
import { Card, DashTitle } from "../../ui";
import { RESOURCES } from "../../admin/defs";

const REF = /^TKR-(ORD|PAY|RFD|RET|DSP|REV)-\d{4}-\d{6}$/i;

type Result = { kind: "idle" } | { kind: "busy" } | { kind: "invalid" } | { kind: "missing"; ref: string } | { kind: "unavailable" } | { kind: "error"; text: string };

/** Looks a reference up on the server. "No record found" is shown only when the server answers 404; an unreachable service says so instead. */
export function AdminLookup() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [r, setR] = useState<Result>({ kind: "idle" });
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ref = q.trim().toUpperCase();
    if (!REF.test(ref)) { setR({ kind: "invalid" }); return; }
    setR({ kind: "busy" });
    try {
      const f = await lookupService.find(ref);
      router.push(dashHref("admin", `${RESOURCES[f.resource].slug}/view/${f.resource}/${encodeURIComponent(f.reference)}`));
    } catch (x) {
      if (x instanceof ApiError && x.notFound) setR({ kind: "missing", ref });
      else if (x instanceof ApiError && x.notConnected) setR({ kind: "unavailable" });
      else setR({ kind: "error", text: x instanceof ApiError ? x.message : "Something went wrong. Try again." });
    }
  };
  return (
    <>
      <DashTitle sub="Look up any order, payment, refund, return, dispute or review by its Tòrkárà reference.">Reference lookup</DashTitle>
      <form noValidate className="mb-5" onSubmit={submit}>
        <div className="flex flex-wrap gap-2">
          <input className="fld !mt-0 min-w-0 flex-1" aria-label="Reference" aria-invalid={r.kind === "invalid" || undefined} placeholder="TKR-ORD-2026-000001" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
          <button className="btn bs" type="submit" disabled={r.kind === "busy"}>{r.kind === "busy" ? "Looking up…" : "Look up"}</button>
        </div>
        {r.kind === "invalid" && <p className="ferr" role="alert">Enter a reference like TKR-ORD-2026-000001.</p>}
      </form>
      {r.kind === "missing" ? (
        <Card><div className="text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-tint text-brand"><Icon name="search" size={26} /></div>
          <h2 className="font-display text-xl font-extrabold">No record found for “{r.ref}”</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted">Check the reference and try again. Letter case does not matter. Format: <b>TKR-ORD-2026-000001</b>. Types: ORD order, PAY payment, RFD refund, RET return, DSP dispute, REV review.</p>
        </div></Card>
      ) : r.kind === "unavailable" || r.kind === "error" ? (
        <Card><p className="text-sm font-bold" role="alert">{r.kind === "error" ? r.text : "Lookup is not available right now."}</p></Card>
      ) : (
        <Card>
          <p className="text-sm text-muted">A reference looks like <b>TKR-ORD-2026-000001</b>: TKR, a three-letter type, the year, and six digits. Letter case does not matter.</p>
          <p className="mt-2 text-xs text-muted">Access levels (full admin and support agent) and the audit record of every lookup are enforced by the backend.</p>
        </Card>
      )}
    </>
  );
}
