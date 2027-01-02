"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { Avatar, VerifiedTick } from "@/components/ui/primitives";
import { SponsoredLabel } from "@/components/home/AdSections";
import { formatMoney } from "@/lib/format";
import { searchService } from "@/lib/search/services";
import type { SuggestResponse, SuggestStore } from "@/lib/search/types";

const VIN = /^[A-HJ-NPR-Za-hj-npr-z0-9]{17}$/;
const MIN_CHARS = 2;
const WAIT_MS = 250;
const PER_SECTION = 3;

interface Row { key: string; href: string; lead: ReactNode; title: ReactNode; sub: string; adRef?: string }
interface Section { title: string; rows: Row[] }

function storeRow(s: SuggestStore): Row {
  return {
    key: `s-${s.id}`, href: `/store/${s.id}`,
    lead: <Avatar name={s.name} kind={s.kind} src={s.avatarUrl} className="h-9 w-9 text-xs" />,
    title: <span className="inline-flex items-center gap-1">{s.name}{s.verified && <VerifiedTick kind={s.kind} size={14} />}</span>,
    sub: s.location ?? "",
  };
}

function sectionsOf(r: SuggestResponse): Section[] {
  const out: Section[] = [
    {
      title: "Parts",
      rows: r.parts.slice(0, PER_SECTION).map((p) => ({
        key: `p-${p.id}`, href: `/p/${p.id}`, adRef: p.sponsored ? p.adRef : undefined,
        lead: <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tint text-brand"><Icon name="package" size={18} /></span>,
        title: <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5">{p.name}{p.sponsored && <SponsoredLabel />}</span>,
        sub: `${formatMoney(p.price)} · ${p.sellerName}`,
      })),
    },
    { title: "Merchants", rows: r.merchants.slice(0, PER_SECTION).map(storeRow) },
    { title: "Distributors", rows: r.distributors.slice(0, PER_SECTION).map(storeRow) },
    {
      title: "People",
      rows: (r.people ?? []).slice(0, PER_SECTION).map((n) => ({
        key: `u-${n.username}`, href: `/people/${n.username}`,
        lead: <Avatar name={n.displayName} kind="individual" src={n.avatarUrl} className="h-9 w-9" />,
        title: n.displayName, sub: `@${n.username} · Buyer`,
      })),
    },
  ];
  return out.filter((s) => s.rows.length > 0);
}

/**
 * Header search with suggestions while typing. Suggestions, their order and which parts are sponsored all come from the
 * server (GET /search/suggest); this component only shows them. Until the service exists nothing drops down and search
 * still works with Enter or the button.
 */
export function SearchBox() {
  const router = useRouter();
  const listId = useId();
  const box = useRef<HTMLFormElement>(null);
  const [q, setQ] = useState("");
  const [data, setData] = useState<SuggestResponse | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const term = q.trim();

  useEffect(() => {
    if (term.length < MIN_CHARS || VIN.test(term)) { setData(null); return; }
    const ctl = new AbortController();
    const t = setTimeout(() => {
      searchService.suggest(term, ctl.signal)
        .then((r) => { if (!ctl.signal.aborted && r.query.trim().toLowerCase() === term.toLowerCase()) { setData(r); setActive(-1); } })
        .catch(() => { if (!ctl.signal.aborted) setData(null); });
    }, WAIT_MS);
    return () => { clearTimeout(t); ctl.abort(); };
  }, [term]);

  useEffect(() => {
    const away = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
  }, []);

  const sections = useMemo(() => (data ? sectionsOf(data) : []), [data]);
  const rows = useMemo(() => sections.flatMap((s) => s.rows), [sections]);
  const shown = open && data !== null && term.length >= MIN_CHARS;
  const seeAll = `/search?q=${encodeURIComponent(term)}`;

  const go = (row: Row) => {
    if (row.adRef) void searchService.adClick(row.adRef).catch(() => undefined);
    setOpen(false);
    router.push(row.href);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (active >= 0 && rows[active]) { go(rows[active]); return; }
    setOpen(false);
    router.push(term ? seeAll : "/search");
  };
  const key = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") { setOpen(false); return; }
    if (!shown || !rows.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % rows.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a <= 0 ? rows.length - 1 : a - 1)); }
  };

  let n = -1;
  return (
    <form ref={box} onSubmit={submit} role="search" className="relative order-last w-full basis-full lg:order-none lg:mr-auto lg:w-auto lg:max-w-[820px] lg:basis-0 lg:flex-1">
      <div className="flex overflow-hidden rounded-full border-[1.5px] border-line bg-panel focus-within:border-brand">
        <input
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={key}
          autoComplete="off"
          role="combobox"
          aria-expanded={shown}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={shown && active >= 0 ? `${listId}-${active}` : undefined}
          aria-label="Search"
          placeholder="Search parts, merchants, distributors or people"
          className="min-w-0 flex-1 bg-transparent px-5 py-3 text-sm outline-none focus-visible:!outline-none"
        />
        <button type="submit" className="m-1 flex h-9 w-11 items-center justify-center rounded-full bg-brand text-white hover:bg-[#1C46C4]" aria-label="Search" title="Search">
          <Icon name="search" size={18} />
        </button>
      </div>
      {shown && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-line bg-panel text-ink shadow-2xl">
          <div className="max-h-[70vh] overflow-y-auto p-2">
            <div id={listId} role="listbox" aria-label="Search suggestions">
              {sections.map((s) => (
                <div key={s.title} role="group" aria-label={s.title}>
                  <p className="px-3 pb-1 pt-3 text-xs font-extrabold uppercase tracking-wide text-muted" aria-hidden="true">{s.title}</p>
                  {s.rows.map((r) => {
                    n += 1;
                    const i = n;
                    return (
                      <Link key={r.key} id={`${listId}-${i}`} role="option" aria-selected={active === i} href={r.href}
                        onClick={(e) => { e.preventDefault(); go(r); }} onMouseEnter={() => setActive(i)}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2 ${active === i ? "bg-tint" : "hover:bg-tint"}`}>
                        {r.lead}
                        <span className="min-w-0 flex-1">
                          <b className="block break-words text-sm">{r.title}</b>
                          <span className="block truncate text-xs text-muted">{r.sub}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
            {rows.length === 0 && <p className="p-4 text-sm text-muted">No quick matches yet.</p>}
            <Link href={seeAll} onClick={() => setOpen(false)} className="mt-1 flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-bold text-brand hover:bg-tint">
              <span className="min-w-0 break-words">See all results for “{term}”</span>
            </Link>
          </div>
        </div>
      )}
    </form>
  );
}
