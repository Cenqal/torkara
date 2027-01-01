"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useToast } from "@/components/ui/Toast";
import type { Loaded } from "@/lib/admin/hooks";
import type { ListQuery, ListResponse } from "@/lib/admin/types";
import { Card, EmptyBlock } from "../ui";
import type { ResourceDef } from "./def";
import { ErrorBlock, Skeleton, errorText } from "./kit";

const PAGE_SIZE = 20;

/**
 * A complete admin list: search (debounced), status tabs with counts, extra filters, sortable columns, pagination,
 * loading, error and empty states. Rows come from GET /admin/{resource}; nothing is created here.
 * `initialTab` and `fixedFilters` let a section show one slice of a shared resource (for example only discounts).
 */
export interface ListViewProps<R extends { reference: string }> {
  def: ResourceDef<R>;
  /** A data hook: called once per render with the current query. */
  useData: (q: ListQuery) => Loaded<ListResponse<R>>;
  detailHref?: (reference: string) => string;
  exportCsv?: (q: ListQuery) => Promise<{ blob: Blob; filename: string }>;
  initialTab?: string; fixedFilters?: Record<string, string>; bare?: boolean;
  /** Extra controls shown beside the search box. */
  toolbar?: React.ReactNode;
}
export function ListView<R extends { reference: string }>({ def, useData, detailHref, exportCsv: doExport, initialTab, fixedFilters, bare, toolbar }: ListViewProps<R>) {
  const toast = useToast();
  const [typed, setTyped] = useState("");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState(initialTab ?? def.tabs?.[0]?.[0] ?? "all");
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [sort, setSort] = useState<{ sort?: string; dir: "asc" | "desc" }>(def.defaultSort ?? { dir: "desc" });
  const [page, setPage] = useState(1);
  useEffect(() => { const t = setTimeout(() => { setSearch(typed); setPage(1); }, 350); return () => clearTimeout(t); }, [typed]);
  const q: ListQuery = { search, tab, filters: { ...filters, ...fixedFilters }, sort: sort.sort, dir: sort.dir, page, pageSize: PAGE_SIZE };
  const L = useData(q);
  const data = L.data;
  const rows = data?.items ?? [];
  const pages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;
  const narrowed = !!search || Object.values(filters).some((v) => v && v !== "all") || tab !== (def.tabs?.[0]?.[0] ?? "all");
  const toggle = (s?: string) => { if (!s) return; setSort((p) => (p.sort === s ? { sort: s, dir: p.dir === "asc" ? "desc" : "asc" } : { sort: s, dir: "asc" })); setPage(1); };
  const exportCsv = async () => {
    try {
      if (!doExport) return;
      const { blob, filename } = await doExport(q);
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename; a.click(); URL.revokeObjectURL(a.href);
    } catch (e) { toast.error(errorText(e, "Could not export.")); }
  };

  const body = (
    <>
      {L.state === "loading" && !data ? <Skeleton /> : L.state === "error" ? <ErrorBlock text={errorText(L.error)} onRetry={L.reload} /> : (
        <div className="overflow-x-auto" aria-busy={L.state === "loading"}>
          <table className="dt w-full text-sm" style={{ minWidth: def.min ?? 560 }}>
            <thead>
              <tr>{def.columns.map((c) => (
                <th key={c.label} aria-sort={c.sort && sort.sort === c.sort ? (sort.dir === "asc" ? "ascending" : "descending") : undefined}>
                  {c.sort ? <button type="button" className="inline-flex items-center gap-1 font-extrabold" onClick={() => toggle(c.sort)}>{c.label}{sort.sort === c.sort && <span className={`inline-block ${sort.dir === "asc" ? "rotate-180" : ""}`}><Icon name="chevron-down" size={14} /></span>}</button> : c.label}
                </th>
              ))}</tr>
            </thead>
            {rows.length > 0 && <tbody>{rows.map((r) => <tr key={r.reference}>{def.columns.map((c, i) => <td key={c.label}>{i === 0 && def.detail && detailHref ? <Link className="font-extrabold text-brand" href={detailHref(r.reference)}>{c.cell(r)}</Link> : c.cell(r)}</td>)}</tr>)}</tbody>}
          </table>
          {rows.length === 0 && (narrowed && L.state === "ready"
            ? <EmptyBlock icon="search" title="No results match" text="Try a different search or filter." />
            : <EmptyBlock icon={def.empty.icon ?? "package"} title={def.empty.title} text={def.empty.text} />)}
        </div>
      )}
      {data && data.total > 0 && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
          <span>Showing {(data.page - 1) * data.pageSize + 1} to {Math.min(data.total, data.page * data.pageSize)} of {data.total}</span>
          <span className="flex items-center gap-2">
            <button type="button" className="btn bl sm" disabled={page <= 1 || L.state === "loading"} onClick={() => setPage(page - 1)}>Previous</button>
            <span>Page {page} of {pages}</span>
            <button type="button" className="btn bl sm" disabled={page >= pages || L.state === "loading"} onClick={() => setPage(page + 1)}>Next</button>
          </span>
        </div>
      )}
    </>
  );
  return (
    <section aria-label={def.label}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {def.searchPlaceholder && (
          <div className="relative min-w-0 flex-1">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"><Icon name="search" size={18} /></span>
            <input className="fld !mt-0 !rounded-full !pl-11" type="search" aria-label={def.searchPlaceholder} placeholder={def.searchPlaceholder} autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} />
          </div>
        )}
        {def.exportable && doExport && <button type="button" className="btn bl sm" onClick={exportCsv}>Export CSV</button>}
        {toolbar}
      </div>
      {def.tabs && (
        <div className="hrow mb-3 flex gap-2" role="group" aria-label="Status">
          {def.tabs.map(([k, l]) => {
            const n = data?.counts?.[k];
            return (
              <button key={k} type="button" aria-pressed={tab === k} onClick={() => { setTab(k); setPage(1); }} className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-bold ${tab === k ? "bg-navy text-white" : "bg-tint text-brand"}`}>
                {l}{n !== undefined && <span className="text-xs opacity-80">{n}</span>}
              </button>
            );
          })}
        </div>
      )}
      {def.filters?.map((f) => (
        <div key={f.key} className="mb-3"><p className="mb-1 text-xs font-extrabold uppercase tracking-wide text-muted">{f.label}</p>
          <div className="hrow flex gap-2" role="group" aria-label={f.label}>
            {f.options.map(([v, l]) => <button key={v} type="button" aria-pressed={(filters[f.key] ?? "all") === v} onClick={() => { setFilters({ ...filters, [f.key]: v }); setPage(1); }} className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-bold ${(filters[f.key] ?? "all") === v ? "bg-navy text-white" : "bg-tint text-brand"}`}>{l}</button>)}
          </div>
        </div>
      ))}
      {bare ? body : <Card>{body}</Card>}
    </section>
  );
}
