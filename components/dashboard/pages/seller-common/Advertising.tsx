"use client";
import Link from "next/link";
import { useState } from "react";
import { formatMoney } from "@/lib/format";
import { Card, DashTitle, DataTable, Stat, StatGrid } from "../../ui";
import type { DashRole } from "../../nav";
import { dashHref } from "../../nav";

const VIEWS = ["Active", "Scheduled", "Waiting", "Completed", "All"];

export function SellerAdvertising({ role }: { role: DashRole }) {
  const [vw, setVw] = useState("Active");
  return (
    <>
      <DashTitle sub={role === "distributor" ? "Distributor · gold tick" : "Merchant · blue tick"} actions={<Link className="btn bs sm" href="/advertise">New campaign</Link>}>Tòrkárà Spotlight</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="Campaigns" value="0" /><Stat label="Live" value="0" /><Stat label="Waiting" value="0" /><Stat label="Spent" value={formatMoney(0)} /></StatGrid></div>
      <div className="hrow mb-4 flex gap-2" role="group" aria-label="Campaign status">
        {VIEWS.map((x) => (
          <button key={x} type="button" aria-pressed={x === vw} onClick={() => setVw(x)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold ${x === vw ? "bg-brand text-white" : "border border-line bg-panel"}`}>{x} (0)</button>
        ))}
      </div>
      <Card>
        <DataTable columns={["Campaign", "Placement", "Dates", "Fee", "Status", "Results", ""]} min={760} empty={{ icon: "megaphone", title: vw === "Active" || vw === "All" ? "No campaigns yet" : `Nothing in ${vw}`, text: "Advertising is optional: promote your parts or store on search, the homepage, categories and campaigns.", cta: <Link className="btn bs" href="/advertise">Create a campaign</Link> }} />
      </Card>
      <Card title="Promotions" className="mt-5">
        <p className="text-sm text-muted">Coupons and platform promotions are run by Tòrkárà. When a promotion covers your parts, you will be told here and in <Link className="font-bold text-brand" href={dashHref(role, "notifications")}>Notifications</Link>.</p>
      </Card>
    </>
  );
}
