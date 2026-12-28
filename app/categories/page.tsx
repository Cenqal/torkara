import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { SYSTEMS, SYSTEM_DESCRIPTIONS, SYSTEM_ICONS } from "@/lib/content/categories";
import { listProducts } from "@/lib/data";

export const metadata = { title: "All categories | Tòrkárà" };

export default async function CategoriesPage() {
  const counts = await Promise.all(SYSTEMS.map(async (c) => (await listProducts({ category: c })).total));
  const all = counts.reduce((a, b) => a + b, 0);
  return (
    <SiteShell>
      <PageHead eyebrow="CATEGORIES" title="All categories" sub="Every part belongs to one vehicle system. Pick a system, then narrow by vehicle type." />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Link href="/search" className="group flex gap-3 rounded-2xl border-2 border-brand bg-tint p-4 transition hover:-translate-y-0.5 hover:shadow-lg">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-white"><Icon name="layers" size={26} /></span>
          <span className="min-w-0">
            <b className="block font-display">All parts</b>
            <span className="block text-sm text-muted">Browse every part from every category in one list</span>
            <span className="mt-1 block text-xs font-bold text-brand">{all} part{all === 1 ? "" : "s"}</span>
          </span>
        </Link>
        {SYSTEMS.map((c, i) => {
          const n = counts[i] ?? 0;
          return (
            <Link key={c} href={`/cat/${encodeURIComponent(c)}`} className="group flex gap-3 rounded-2xl border border-line bg-panel p-4 transition hover:-translate-y-0.5 hover:border-brand hover:shadow-lg">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-tint text-brand transition group-hover:bg-brand group-hover:text-white"><Icon name={SYSTEM_ICONS[c] ?? "package"} size={26} /></span>
              <span className="min-w-0">
                <b className="block font-display">{c}</b>
                <span className="block text-sm text-muted">{SYSTEM_DESCRIPTIONS[c]}</span>
                <span className={`mt-1 block text-xs font-bold ${n ? "text-brand" : "text-muted"}`}>{n ? `${n} part${n === 1 ? "" : "s"}` : "No parts listed yet"}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </SiteShell>
  );
}
