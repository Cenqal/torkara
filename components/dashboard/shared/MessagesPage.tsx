"use client";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { DashRole } from "../nav";

/** Messages: conversation list (search, All/Unread) and chat pane. Conversations arrive from the messaging service. */
export function MessagesPage({ role }: { role: DashRole }) {
  const [unread, setUnread] = useState(false);
  const [q, setQ] = useState("");
  const chip = (isUnread: boolean, label: string) => {
    const on = unread === isUnread;
    return (
      <button type="button" aria-pressed={on} onClick={() => setUnread(isUnread)} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold ${on ? "bg-brand text-white" : "bg-tint text-brand"}`}>
        {label}
      </button>
    );
  };
  return (
    <div className="overflow-hidden rounded-[24px] border border-line bg-panel lg:grid lg:grid-cols-[360px_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)]" style={{ height: "min(780px,calc(100dvh - 7.5rem))" }} data-role={role}>
      <section className="flex h-full min-h-0 flex-col border-line lg:border-r" aria-label="Conversations">
        <div className="px-4 pb-2 pt-4">
          <h1 className="font-display text-2xl font-extrabold">Messages</h1>
          <div className="relative mt-3">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"><Icon name="search" size={18} /></span>
            <input className="fld !mt-0 !rounded-full !pl-11 !pr-10" aria-label="Search messages" placeholder="Search messages" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
            {q && (
              <button type="button" onClick={() => setQ("")} className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-tint" aria-label="Clear search"><Icon name="close" size={14} /></button>
            )}
          </div>
          <div className="mt-3 flex gap-2" role="group" aria-label="Filter conversations">{chip(false, "All")}{chip(true, "Unread")}</div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto pb-2">
          <p className="px-6 py-10 text-center text-sm text-muted">{unread ? "You are all caught up." : q ? "No conversations match." : "No conversations yet."}</p>
        </div>
      </section>
      <section className="hidden h-full min-h-0 flex-col items-center justify-center p-8 text-center lg:flex" aria-label="Chat">
        <span className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-tint text-brand"><Icon name="chat" size={34} /></span>
        <h2 className="font-display text-xl font-extrabold">Your messages</h2>
        <p className="mt-1 max-w-xs text-sm text-muted">Pick a conversation to read it or reply. Offers, quotes and order updates all land here.</p>
      </section>
    </div>
  );
}
