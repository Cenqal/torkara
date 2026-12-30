"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ProfileBadge } from "@/components/profile/ProfileBadge";
import { dashHref, type DashRole } from "@/components/dashboard/nav";
import { formatMoney } from "@/lib/format";
import type { Viewer } from "@/lib/session";

const BTN = "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-panel text-ink hover:bg-tint lg:!w-auto lg:gap-2 lg:!pl-[2px] lg:!pr-4";

/** Signed-in Account menu. Shown on the dashboards for review; the real session (name, wallet, sign out) comes with accounts. */
export function AccountMenu({ viewer }: { viewer: Exclude<Viewer, { kind: "guest" }> | Viewer }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open]);

  const kind = viewer.kind;
  if (kind === "guest") return null;
  const role: DashRole = kind === "individual" ? "buyer" : kind;
  const admin = kind === "admin";
  const label = kind === "individual" ? "Individual account" : kind === "merchant" ? "Merchant account" : kind === "distributor" ? "Distributor account" : "Master Dashboard";
  const rows: [string, string, string][] = admin
    ? [["My dashboard", "dash", dashHref(role)]]
    : [
        ["My dashboard", "dash", dashHref(role)],
        [kind === "individual" ? "My profile" : "My storefront", kind === "individual" ? "user" : "store", dashHref(role, kind === "individual" ? "settings/profile" : "settings/storefront")],
        ["Settings", "settings", dashHref(role, "settings")],
        ["Account security", "shield", dashHref(role, "settings/security")],
        ...(kind === "individual" ? ([["Wishlist", "heart", dashHref(role, "saved")]] as [string, string, string][]) : []),
      ];

  return (
    <div ref={box} className="relative">
      {/* Phones: a plain link to the dashboard (the menu drawer already has the rest). Tablets and larger: opens the Account menu. */}
      <Link href={dashHref(role)} className={`${BTN} sm:hidden`} aria-label="Open my dashboard" title="My dashboard">
        <ProfileBadge round size={38} />
      </Link>
      <button type="button" className={`${BTN} hidden sm:flex ${open ? "!border-brand !bg-brand !text-white" : ""}`} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} aria-label="Account menu" title="Account">
        <ProfileBadge round size={38} />
        <span className="hidden text-sm font-bold lg:inline">Account</span>
      </button>
      {open && (
        <div role="menu" aria-label="Account" className="absolute right-0 top-[calc(100%+10px)] hidden sm:block z-[60] w-[320px] max-w-[calc(100vw-24px)] rounded-3xl border border-line bg-panel p-3 shadow-2xl">
          <div className="flex items-center gap-3 rounded-2xl bg-tint p-3">
            <ProfileBadge size={44} logoUrl={viewer.logoUrl} />
            <span className="min-w-0 flex-1"><b className="block truncate text-sm">{viewer.displayName || (admin ? "Admin" : "Your account")}</b><span className="text-xs text-muted">{label}</span></span>
          </div>
          {!admin && (
            <Link role="menuitem" href={dashHref(role, "wallet")} className="phd relative mt-3 flex items-center justify-between gap-3 overflow-hidden rounded-2xl bg-brand p-4 text-white">
              <span><span className="block text-xs font-bold opacity-90">Tòrkárà Wallet</span><span className="block font-display text-2xl font-extrabold">{formatMoney(0)}</span></span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20"><Icon name="wallet" size={20} /></span>
            </Link>
          )}
          <div className="mt-2 flex flex-col">
            {rows.map(([t, ic, href]) => (
              <Link key={t} role="menuitem" href={href} className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-bold hover:bg-tint">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-tint text-brand"><Icon name={ic} size={18} /></span>
                <span className="flex-1">{t}</span><Icon name="chevron-right" size={16} />
              </Link>
            ))}
            {/* Ends the session once accounts exist. */}
            <button type="button" role="menuitem" className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-left text-sm font-bold hover:bg-tint">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-tint text-brand"><Icon name="logout" size={18} /></span>
              <span className="flex-1">Sign out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
