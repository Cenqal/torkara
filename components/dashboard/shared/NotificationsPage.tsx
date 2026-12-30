"use client";
import { useState } from "react";
import { DashTitle } from "../ui";
import { Icon } from "@/components/ui/Icon";
import { OrderReceipt, WalletReceipt } from "./Receipts";
import type { AppNotification } from "@/lib/types";
import type { DashRole } from "../nav";

const FILTERS = [["all", "All"], ["unread", "Unread"], ["orders", "Orders"], ["updates", "Updates"]] as const;
type F = (typeof FILTERS)[number][0];

const match = (n: AppNotification, f: F) => f === "all" || (f === "unread" ? !n.read : f === "orders" ? n.kind === "order" : n.kind !== "order");

/**
 * Notifications with All / Unread / Orders / Updates filters. Items arrive from the notification service.
 * A wallet notification opens as a transaction receipt (reference, date, method, status). An order notification
 * opens as an itemised receipt listing every product bought.
 */
export function NotificationsPage({ role, items = [] }: { role: DashRole; items?: AppNotification[] }) {
  const [f, setF] = useState<F>("all");
  const [open, setOpen] = useState<string | null>(null);
  const shown = items.filter((n) => match(n, f));
  return (
    <div data-role={role}>
      <DashTitle sub="Offers, orders, messages and wallet activity in one place.">Notifications</DashTitle>
      <div className="hrow mb-4 flex max-w-3xl gap-2" role="group" aria-label="Filter notifications">
        {FILTERS.map(([k, l]) => (
          <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)} className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold ${f === k ? "bg-brand text-white" : "border border-line bg-panel"}`}>
            {l}<span className={f === k ? "text-white/80" : "text-muted"}>{items.filter((n) => match(n, k)).length}</span>
          </button>
        ))}
      </div>
      <div className="pn max-w-3xl !p-2">
        {shown.length === 0 ? (
          <p className="p-6 text-center text-sm text-muted">{f === "unread" ? "You are all caught up." : "Nothing here yet."}</p>
        ) : (
          <ul className="divide-y divide-line">
            {shown.map((n) => {
              const isOpen = open === n.id;
              return (
                <li key={n.id}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : n.id)} className="flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left transition hover:bg-tint">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-brand"><Icon name={n.kind === "wallet" ? "wallet" : n.kind === "order" ? "package" : "bell"} size={18} /></span>
                    <span className="min-w-0 flex-1"><b className="block text-sm">{n.title}</b><span className="block text-xs text-muted">{new Date(n.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span></span>
                    {!n.read && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-spark" aria-label="Unread" />}
                    <span className="text-muted"><Icon name="chevron-down" size={18} className={isOpen ? "rotate-180" : ""} /></span>
                  </button>
                  {isOpen && (
                    <div className="px-2 pb-4 pt-2">
                      {n.kind === "wallet" && <WalletReceipt e={n.wallet} />}
                      {n.kind === "order" && <OrderReceipt o={n.order} href={n.orderHref} />}
                      {n.kind === "update" && n.text && <p className="rounded-xl bg-tint p-3 text-sm">{n.text}</p>}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
