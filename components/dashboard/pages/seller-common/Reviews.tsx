"use client";
import Link from "next/link";
import { Card, DashTitle, Stat, StatGrid } from "../../ui";
import { AccountList } from "../../account/Account";
import { useReviewsSummary } from "@/lib/account/hooks";
import type { DashRole } from "../../nav";

export function SellerReviews({ role }: { role: string }) {
  const s = useReviewsSummary().data;
  const p = (n?: number) => (n === undefined ? "—" : `${n}%`);
  return (
    <div data-role={role}>
      <DashTitle sub={role === "distributor" ? "Distributor · gold tick" : "Merchant · blue tick"} actions={<Link className="btn bl sm" href="/sellers">View public profile</Link>}>Ratings and reviews</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="Average rating" value={s ? (s.average !== undefined ? s.average.toFixed(1) : "None yet") : "—"} /><Stat label="Reviews" value={s ? String(s.total) : "—"} /><Stat label="Replied" value={p(s?.repliedPercent)} /><Stat label="Return rate" value={p(s?.returnRatePercent)} /></StatGrid></div>
      <div className="grid items-start gap-5 lg:grid-cols-[1fr_2fr]">
        <Card>
          <p className="font-display text-5xl font-extrabold">{s?.average !== undefined ? s.average.toFixed(1) : "–"}</p>
          <p className="text-sm text-muted">{s ? `${s.total} reviews` : "—"}</p>
          {(["5", "4", "3", "2", "1"] as const).map((k) => {
            const c = s?.byStars[k] ?? 0; const pct = s && s.total ? Math.round((c / s.total) * 100) : 0;
            return <div key={k}><p className="mt-2 text-sm text-muted">{k} star{k === "1" ? "" : "s"} · {s ? c : "—"}</p><div className="h-2 overflow-hidden rounded-full bg-tint"><div className="h-full bg-spark" style={{ width: `${pct}%` }} /></div></div>;
          })}
        </Card>
        <AccountList role={role as DashRole} resource="reviews" fixedFilters={{ kind: "received" }} />
      </div>
    </div>
  );
}
