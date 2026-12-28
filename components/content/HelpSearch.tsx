"use client";
import Link from "next/link";
import { useState } from "react";
import { HELP_ARTICLES } from "@/lib/content/help";

export function HelpSearch() {
  const [q, setQ] = useState("");
  const t = q.trim().toLowerCase();
  const hits = t ? HELP_ARTICLES.filter((a) => (a[2] + " " + a[3]).toLowerCase().includes(t)).slice(0, 6) : [];
  return (
    <div className="mx-auto mt-5 max-w-xl text-left">
      <label className="flex overflow-hidden rounded-full bg-panel">
        <span className="sr-only">Search help articles</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search help articles" placeholder="Search help articles" className="min-w-0 flex-1 bg-transparent px-5 py-4 text-ink" />
      </label>
      <div className="mt-2" aria-live="polite">
        {t && hits.length === 0 && <p className="rounded-2xl bg-panel p-4 text-sm text-muted">No articles match “{q}”.</p>}
        {hits.length > 0 && (
          <div className="overflow-hidden rounded-2xl bg-panel text-ink">
            {hits.map((a) => (
              <Link key={a[0]} href={`/help/${a[1]}/${a[0]}`} className="block border-t border-line px-4 py-3 first:border-0">
                <b className="block text-sm">{a[2]}</b>
                <span className="block text-xs text-muted">{a[3]}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
