"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { Character } from "@/components/profile/Character";
import { useProfileLook } from "@/components/profile/ProfileContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { NAV, ROLE_LABEL, ROLE_ROOT, dashHref, type DashRole } from "./nav";

const titleCase = (s: string) => decodeURIComponent(s).replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());

function SbRow({ icon, label, href, on }: { icon: string; label: string; href: string; on?: boolean }) {
  return (
    <Link href={href} aria-current={on ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-2 py-2 text-sm font-bold transition ${on ? "bg-tint text-brand" : "hover:bg-tint"}`}>
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${on ? "bg-brand text-white" : "bg-tint text-brand"}`}>
        <Icon name={icon} size={18} />
      </span>
      <span className="min-w-0 flex-1 truncate">{label}</span>
    </Link>
  );
}

/** Dashboard frame: site header, sidebar (drawer on small screens), breadcrumb trail and content area. */
export function DashShell({ role, children, logoUrl }: { role: DashRole; children: ReactNode; logoUrl?: string }) {
  const path = usePathname() ?? "";
  const look = useProfileLook();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, []);
  const base = dashHref(role);
  const rest = path.startsWith(base) ? path.slice(base.length).replace(/^\//, "") : "";
  const first = rest.split("/")[0] ?? "";
  const items = NAV[role];
  const current = items.find((n) => n.slug === first) ?? items[0]!;
  const segs = rest.split("/").filter(Boolean).slice(1).filter((x) => x !== "case");
  const trail: [string, string | null][] = [["Home", "/"], [ROLE_ROOT[role], base]];
  if (current.slug) {
    if (segs.length) {
      trail.push([current.label, dashHref(role, current.slug)]);
      segs.forEach((s) => trail.push([/^\d+$/.test(s) ? `#${s}` : s === "new" ? "New" : titleCase(s), null]));
    } else trail.push([current.label, null]);
  }
  const roleName = role === "buyer" ? "Your account" : role === "admin" ? "Platform admin" : "Your store";
  return (
    <>
      <SiteHeader />
      <div className="lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
        <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className={`fixed inset-0 z-[54] lg:hidden ${open ? "" : "hidden"}`} style={{ background: "rgba(11,27,77,.45)", backdropFilter: "blur(3px)" }} />
        <aside
          aria-label="Dashboard menu"
          className={`fixed inset-y-0 left-0 z-[55] flex w-[320px] max-w-[88vw] flex-col overflow-y-auto bg-panel p-5 outline-none transition-transform duration-200 lg:sticky lg:top-[var(--hh,0px)] lg:z-auto lg:h-[calc(100vh-var(--hh,0px))] lg:w-auto lg:max-w-none lg:translate-x-0 lg:border-r lg:border-line shadow-[24px_0_60px_rgba(11,27,77,.25)] lg:shadow-none ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <Link href="/" className="block font-display text-2xl font-extrabold text-brand" aria-label="Tòrkárà home">Tòrkárà<span className="text-spark">.</span></Link>
            <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full border border-line hover:bg-tint" onClick={() => setOpen(false)} aria-label="Close menu"><Icon name="close" size={18} /></button>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-tint p-3">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden ${role === "buyer" ? "rounded-full" : "rounded-[22%]"} bg-navy text-white`}>
              {role === "buyer" && look.character !== null ? <Character index={look.character} bg={look.background} /> : (role === "merchant" || role === "distributor") && logoUrl ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={logoUrl} alt="" className="h-full w-full object-cover" /> : <Icon name={role === "buyer" ? "user" : role === "admin" ? "shield" : "store"} size={20} />}
            </span>
            <span className="min-w-0 flex-1">
              <b className="block truncate text-sm">{roleName}</b>
              <span className="text-xs text-muted">{ROLE_LABEL[role]}</span>
            </span>
          </div>
          <nav className="mt-4 flex flex-col gap-1" aria-label="Dashboard">
            {items.map((n) => (
              <SbRow key={n.slug} icon={n.icon} label={n.label} href={dashHref(role, n.slug)} on={n.slug === current.slug && (n.slug !== "" || rest === "")} />
            ))}
          </nav>
          <div className="mt-auto space-y-1 border-t border-line pt-3 lg:mt-6">
            <SbRow icon="help" label="Help Center" href="/help" />
          </div>
        </aside>
        <div className="min-w-0">
          <main className="px-4 py-6 sm:px-8 lg:py-8">
            <div className="mx-auto max-w-[87.5rem]">
              <nav aria-label="Dashboard sections" className="hrow -mx-4 mb-4 gap-2 px-4 sm:-mx-8 sm:px-8 lg:hidden">
                {items.map((n) => {
                  const on = n.slug === current.slug && (n.slug !== "" || rest === "");
                  return <Link key={n.slug} href={dashHref(role, n.slug)} aria-current={on ? "page" : undefined} className={`rounded-full border px-4 py-2 text-sm font-bold ${on ? "border-brand bg-brand text-white" : "border-line bg-panel text-ink"}`}>{n.label}</Link>;
                })}
              </nav>
              {trail.length > 2 && (
                <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm font-bold">
                  {trail.map(([l, h], idx) => {
                    const last = idx === trail.length - 1;
                    return (
                      <span key={idx} className="inline-flex items-center gap-1.5">
                        {idx > 0 && <span className="text-muted" aria-hidden="true"><Icon name="chevron-right" size={14} /></span>}
                        {last || !h ? <span aria-current={last ? "page" : undefined} className={last ? "truncate" : "text-muted"}>{l}</span> : <Link href={h} className="text-muted hover:text-brand">{l}</Link>}
                      </span>
                    );
                  })}
                </nav>
              )}
              {children}
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
