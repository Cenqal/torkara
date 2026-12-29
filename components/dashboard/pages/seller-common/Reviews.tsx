"use client";
import Link from "next/link";
import { useState } from "react";
import { Card, DashTitle, Stat, StatGrid } from "../../ui";

const FILTERS = [["all", "All"], ["need", "Needs reply"], ["replied", "Replied"], ["low", "3 stars or less"]] as const;

export function SellerReviews({ role }: { role: string }) {
  const [f, setF] = useState<string>("all");
  return (
    <div data-role={role}>
      <DashTitle sub={role === "distributor" ? "Distributor · gold tick" : "Merchant · blue tick"} actions={<Link className="btn bl sm" href="/sellers">View public profile</Link>}>Ratings and reviews</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="Average rating" value="None yet" /><Stat label="Reviews" value="0" /><Stat label="Replied" value="0%" /><Stat label="Return rate" value="0%" /></StatGrid></div>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card>
          <p className="font-display text-5xl font-extrabold">–</p>
          <p className="text-sm text-muted">0 reviews</p>
          {[5, 4, 3, 2, 1].map((k) => (
            <div key={k}><p className="mt-2 text-sm text-muted">{k} star{k === 1 ? "" : "s"} · 0</p><div className="h-2 overflow-hidden rounded-full bg-tint"><div className="h-full bg-spark" style={{ width: "0%" }} /></div></div>
          ))}
        </Card>
        <div className="space-y-4">
          <div className="hrow flex gap-2" role="group" aria-label="Filter reviews">
            {FILTERS.map(([k, l]) => (
              <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)} className={`chip whitespace-nowrap ${f === k ? "on" : ""}`}>{l} <b>0</b></button>
            ))}
          </div>
          <Card><p className="text-sm text-muted">No reviews yet.</p></Card>
        </div>
      </div>
    </div>
  );
}
