"use client";
import { useState } from "react";
import { DashTitle } from "../ui";
import type { DashRole } from "../nav";

const FILTERS = [["all", "All"], ["unread", "Unread"], ["orders", "Orders"], ["updates", "Updates"]] as const;

/** Notifications with All / Unread / Orders / Updates filters. Items arrive from the notification service. */
export function NotificationsPage({ role }: { role: DashRole }) {
  const [f, setF] = useState<(typeof FILTERS)[number][0]>("all");
  return (
    <div data-role={role}>
      <DashTitle sub="Offers, orders, messages and wallet activity in one place.">Notifications</DashTitle>
      <div className="hrow mb-4 flex max-w-3xl gap-2" role="group" aria-label="Filter notifications">
        {FILTERS.map(([k, l]) => (
          <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)} className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold ${f === k ? "bg-brand text-white" : "border border-line bg-panel"}`}>
            {l}<span className={f === k ? "text-white/80" : "text-muted"}>0</span>
          </button>
        ))}
      </div>
      <div className="pn max-w-3xl !p-2">
        <p className="p-6 text-center text-sm text-muted">{f === "unread" ? "You are all caught up." : "Nothing here yet."}</p>
      </div>
    </div>
  );
}
