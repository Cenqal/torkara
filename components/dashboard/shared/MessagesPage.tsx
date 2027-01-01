"use client";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { DashRole } from "../nav";
import { useLoader } from "@/lib/admin/hooks";
import { useAccountList } from "@/lib/account/hooks";
import { messageService } from "@/lib/account/services";
import { ErrorBlock, Skeleton, errorText, fmtDateTime } from "../admin/kit";

/** Messages: conversation list (search, All/Unread) and chat pane. Conversations arrive from the messaging service. */
export function MessagesPage({ role }: { role: DashRole }) {
  const [unread, setUnread] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string | null>(null);
  const [term, setTerm] = useState("");
  useEffect(() => { const t = setTimeout(() => setTerm(q.trim()), 300); return () => clearTimeout(t); }, [q]);
  const list = useAccountList("conversations", { search: term || undefined, tab: unread ? "unread" : undefined, page: 1, pageSize: 50 });
  const items = list.data?.items ?? [];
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
          {list.state === "loading" ? <div className="p-4"><Skeleton rows={4} /></div>
            : list.state === "error" ? <div className="p-4"><ErrorBlock text={errorText(list.error)} onRetry={list.reload} /></div>
            : items.length === 0 ? <p className="px-6 py-10 text-center text-sm text-muted">{list.state === "unconnected" ? "Messages are not available yet." : unread ? "You are all caught up." : q ? "No conversations match." : "No conversations yet."}</p>
            : (
              <ul>{items.map((c) => (
                <li key={c.reference}>
                  <button type="button" onClick={() => setSel(c.reference)} aria-current={sel === c.reference || undefined} className={`flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-tint ${sel === c.reference ? "bg-tint" : ""}`}>
                    <span className="min-w-0 flex-1"><b className="block truncate text-sm">{c.counterpartyName}</b><span className="block truncate text-xs text-muted">{c.subject}</span><span className="block truncate text-sm">{c.lastMessage}</span></span>
                    {c.unread && <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-spark" aria-label="Unread" />}
                  </button>
                </li>))}
              </ul>
            )}
        </div>
      </section>
      {sel ? <Thread key={sel} reference={sel} onBack={() => setSel(null)} onRead={list.reload} /> : (
      <section className="hidden h-full min-h-0 flex-col items-center justify-center p-8 text-center lg:flex" aria-label="Chat">
        <span className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-tint text-brand"><Icon name="chat" size={34} /></span>
        <h2 className="font-display text-xl font-extrabold">Your messages</h2>
        <p className="mt-1 max-w-xs text-sm text-muted">Pick a conversation to read it or reply. Offers, quotes and order updates all land here.</p>
      </section>)}
    </div>
  );
}

function Thread({ reference, onBack, onRead }: { reference: string; onBack: () => void; onRead: () => void }) {
  const t = useLoader((sig) => messageService.list(reference, sig), [reference]);
  const [text, setText] = useState("");
  const [sent, setSent] = useState<{ reference: string; at: string; mine: boolean; text: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  useEffect(() => { if (t.state === "ready") messageService.markRead(reference).then(onRead, () => {}); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [t.state, reference]);
  const all = [...(t.data?.items ?? []), ...sent];
  const send = async () => {
    const v = text.trim(); if (!v || busy) return;
    setBusy(true); setErr("");
    try { const r = await messageService.send(reference, v); setSent((p) => [...p, r.message]); setText(""); }
    catch (e) { setErr(errorText(e, "Your message was not sent.")); }
    setBusy(false);
  };
  return (
    <section className="flex h-full min-h-0 flex-col max-lg:fixed max-lg:inset-0 max-lg:z-40 max-lg:bg-panel" aria-label="Chat">
      <div className="flex items-center gap-2 border-b border-line p-3 lg:hidden"><button type="button" className="btn bl sm" onClick={onBack}>Back</button></div>
      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-4">
        {t.state === "loading" ? <Skeleton rows={3} /> : t.state === "error" ? <ErrorBlock text={errorText(t.error)} onRetry={t.reload} />
          : all.length === 0 ? <p className="text-center text-sm text-muted">No messages yet.</p>
          : all.map((m) => (
            <div key={m.reference} className={`flex ${m.mine ? "justify-end" : ""}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${m.mine ? "bg-brand text-white" : "bg-tint"}`}><p className="whitespace-pre-wrap break-words">{m.text}</p><p className="mt-1 text-[11px] opacity-70">{fmtDateTime(m.at)}</p></div>
            </div>))}
      </div>
      <form className="border-t border-line p-3" onSubmit={(e) => { e.preventDefault(); void send(); }}>
        {err && <p className="ferr mb-2" role="alert">{err}</p>}
        <div className="flex gap-2"><input className="fld !mt-0 flex-1" aria-label="Message" maxLength={2000} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message" /><button className="btn bs" disabled={busy || !text.trim()}>{busy ? "Sending…" : "Send"}</button></div>
        <p className="mt-1 text-xs text-muted">Phone numbers, email addresses and links are removed from messages.</p>
      </form>
    </section>
  );
}
