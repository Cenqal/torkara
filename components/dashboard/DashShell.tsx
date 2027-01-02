"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { ProfileBadge } from "@/components/profile/ProfileBadge";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { StaffAccessProvider, useStaff } from "./StaffAccess";
import { EmptyState } from "@/components/ui/primitives";
import { AccountSummaryProvider } from "./account/Account";
import { AdminSummaryProvider, useAdminSummary } from "./admin/SummaryContext";
import { NAV, ROLE_LABEL, ROLE_ROOT, dashHref, type DashRole } from "./nav";

const titleCase = (s: string) => decodeURIComponent(s).replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());

function SbRow({ icon, label, href, on, badge }: { icon: string; label: string; href: string; on?: boolean; badge?: number }) {
  return (
    <Link href={href} aria-current={on ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-2 py-2 text-sm font-bold transition ${on ? "bg-tint text-brand" : "hover:bg-tint"}`}>
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${on ? "bg-brand text-white" : "bg-tint text-brand"}`}>
        <Icon name={icon} size={18} />
      </span>
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {badge ? <span className="rounded-full bg-spark px-2 py-0.5 text-xs font-extrabold text-ink" aria-label={`${badge} waiting`}>{badge}</span> : null}
    </Link>
  );
}

/** Dashboard frame: site header, sidebar (drawer on small screens), breadcrumb trail and content area. */
export function DashShell(p: { role: DashRole; children: ReactNode; logoUrl?: string }) {
  const frame = <StaffAccessProvider><DashFrame {...p} /></StaffAccessProvider>;
  return p.role === "admin" ? <AdminSummaryProvider>{frame}</AdminSummaryProvider> : <AccountSummaryProvider>{frame}</AccountSummaryProvider>;
}

function DashFrame({ role, children, logoUrl }: { role: DashRole; children: ReactNode; logoUrl?: string }) {
  const staff = useStaff();
  const queues = useAdminSummary().data?.queues;
  const path = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const o = () => setOpen(true);
    window.addEventListener("tk:dash-menu", o);
    return () => window.removeEventListener("tk:dash-menu", o);
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, []);
  const base = dashHref(role);
  const rest = path.startsWith(base) ? path.slice(base.length).replace(/^\//, "") : "";
  const first = rest.split("/")[0] ?? "";
  const items = role === "admin" ? NAV.admin.filter((n) => staff.canSee(n.slug)) : NAV[role];
  const blocked = role === "admin" && !staff.canSee(first);
  const current = NAV[role].find((n) => n.slug === first) ?? items[0]!;
  const all = rest.split("/").filter(Boolean).slice(1).filter((x) => x !== "dispute");
  const segs = role === "admin" && all[0] === "view" ? all.slice(2) : all;
  const trail: [string, string | null][] = [["Home", "/"], [ROLE_ROOT[role], base]];
  if (current.slug) {
    if (segs.length) {
      trail.push([current.label, dashHref(role, current.slug)]);
      segs.forEach((s) => trail.push([/^\d+$/.test(s) ? `#${s}` : /^TKR-/i.test(decodeURIComponent(s)) ? decodeURIComponent(s) : s === "new" ? "New" : titleCase(s), null]));
    } else trail.push([current.label, null]);
  }
  const roleName = role === "buyer" ? "Your account" : role === "admin" ? "Platform admin" : "Your store";
  return (
    <>
      <SiteHeader />
      <div className="lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
        <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className={`fixed inset-0 z-[54] lg:hidden ${open ? "" : "hidden"}`} style={{ background: "rgba(11,27,77,.45)", backdropFilter: "blur(3px)" }} />
        <aside
          id="dash-drawer" aria-label="Dashboard menu"
          className={`fixed inset-y-0 left-0 z-[55] flex w-[320px] max-w-[88vw] flex-col overflow-y-auto bg-panel p-5 outline-none transition-transform duration-200 lg:sticky lg:top-[var(--hh,0px)] lg:z-auto lg:h-[calc(100vh-var(--hh,0px))] lg:w-auto lg:max-w-none lg:translate-x-0 lg:border-r lg:border-line shadow-[24px_0_60px_rgba(11,27,77,.25)] lg:shadow-none ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <Link href="/" className="block font-display text-2xl font-extrabold text-brand" aria-label="Tòrkárà home">Tòrkárà<span className="text-spark">.</span></Link>
            <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full border border-line hover:bg-tint" onClick={() => setOpen(false)} aria-label="Close menu"><Icon name="close" size={18} /></button>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-tint p-3">
            <ProfileBadge kind={role === "buyer" ? "individual" : role} logoUrl={logoUrl} size={44} />
            <span className="min-w-0 flex-1">
              <b className="block truncate text-sm">{roleName}</b>
              <span className="text-xs text-muted">{ROLE_LABEL[role]}</span>
            </span>
          </div>
          <nav className="mt-4 flex flex-col gap-1" aria-label="Dashboard">
            {items.map((n) => (
              <SbRow key={n.slug} icon={n.icon} label={n.label} href={dashHref(role, n.slug)} on={n.slug === current.slug && (n.slug !== "" || rest === "")} badge={role === "admin" && queues ? (queues[n.slug] ?? 0) + (n.slug === "sellers" ? queues.dealers ?? 0 : 0) : undefined} />
            ))}
          </nav>
          <div className="mt-auto space-y-1 border-t border-line pt-3 lg:mt-6">
            <SbRow icon="help" label="Help Center" href="/help" />
            {/* Needs sign-in to work: the button is in place and ends the session once accounts exist. */}
            <button type="button" className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-sm font-bold transition hover:bg-tint">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tint text-brand"><Icon name="logout" size={18} /></span>
              <span className="min-w-0 flex-1 truncate">Sign out</span>
            </button>
          </div>
        </aside>
        <div className="min-w-0">
          <main className="px-4 py-6 sm:px-8 lg:py-8">
            <div className="mx-auto max-w-[87.5rem]">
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
              {blocked ? <EmptyState icon="shield" title="Not available for your role" text="This section is outside the access your role has. Ask the Master Admin if you need it." /> : children}
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
