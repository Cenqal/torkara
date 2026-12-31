"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { useViewer } from "@/lib/session";
import { dashHref } from "@/components/dashboard/nav";
import { AccountMenu } from "./AccountMenu";
import { ProfileBadge } from "@/components/profile/ProfileBadge";
import { HEADER_SYSTEMS, SYSTEM_ICONS } from "@/lib/content/categories";

const ICON_BTN = "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-panel text-ink hover:bg-tint";

const QUICK_TILES = [
  ["zap", "Flash sales", "/flash", "#FDEBDD", "#C4560A"],
  ["tag", "Make an offer", "/offers", "#E6ECFD", "#275EED"],
  ["scale", "Compare sellers", "/compare", "#E6ECFD", "#275EED"],
  ["package", "Bulk quotes", "/bulk", "#FFF7DC", "#8A5A00"],
] as const;

function DrawerRow({ icon, label, href, onNavigate }: { icon: string; label: string; href: string; onNavigate: () => void }) {
  return (
    <Link href={href} onClick={onNavigate} className="flex items-center gap-3 rounded-xl px-2 py-2 text-sm font-bold transition hover:bg-tint">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tint text-brand">
        <Icon name={icon} size={18} />
      </span>
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <span className="text-muted">
        <Icon name="chevron-right" size={18} />
      </span>
    </Link>
  );
}

export function SiteHeader({ cartCount = 0 }: { cartCount?: number }) {
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState("");
  const drawerRef = useRef<HTMLElement>(null);
  const path = usePathname() ?? "";
  const onDash = path.startsWith("/dashboard");
  const viewer = useViewer();

  useEffect(() => {
    if (!menu) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawerRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/search?q=${encodeURIComponent(term)}` : "/search");
  };
  const close = () => setMenu(false);

  return (
    <>
      <header className="sticky top-0 z-40">
        <div className="border-b border-line bg-panel py-3">
          <div className="mx-auto flex max-w-[105rem] flex-wrap items-center gap-2.5 px-4 sm:gap-3 sm:px-8 lg:gap-4">
            <button className={`${ICON_BTN} lg:hidden`} onClick={() => (onDash ? window.dispatchEvent(new Event("tk:dash-menu")) : setMenu(true))} aria-controls={onDash ? "dash-drawer" : "site-drawer"} aria-expanded={onDash ? undefined : menu} aria-label={onDash ? "Open dashboard menu" : "Open menu"} title="Menu">
              <Icon name="menu" />
            </button>
            <Link href="/" className="mr-auto font-display text-2xl font-extrabold text-brand lg:mr-4 xl:mr-10" aria-label="Tòrkárà home">
              Tòrkárà<span className="text-spark">.</span>
            </Link>
            <form onSubmit={submit} role="search" className="relative order-last w-full basis-full lg:order-none lg:mr-auto lg:w-auto lg:max-w-[820px] lg:basis-0 lg:flex-1">
              <div className="flex overflow-hidden rounded-full border-[1.5px] border-line bg-panel focus-within:border-brand">
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  autoComplete="off"
                  aria-label="Search"
                  placeholder="Search parts, merchants, distributors or people"
                  className="min-w-0 flex-1 bg-transparent px-5 py-3 text-sm outline-none focus-visible:!outline-none"
                />
                <button type="submit" className="m-1 flex h-9 w-11 items-center justify-center rounded-full bg-brand text-white hover:bg-[#1C46C4]" aria-label="Search" title="Search">
                  <Icon name="search" size={18} />
                </button>
              </div>
            </form>
            <span className="hidden w-4 shrink-0 lg:block xl:w-10" aria-hidden="true" />
            {viewer.kind !== "guest" && (
              <Link href={dashHref(viewer.kind === "individual" ? "buyer" : viewer.kind, "notifications")} className={ICON_BTN} aria-label="Notifications" title="Notifications">
                <Icon name="bell" />
              </Link>
            )}
            {viewer.kind === "guest" ? (
              <Link href="/signup" className={`${ICON_BTN} lg:!w-auto lg:gap-2 lg:!px-4`} aria-label="Sign in or sign up" title="Sign in or sign up">
              <ProfileBadge round size={38} />
              <span className="hidden text-sm font-bold lg:inline">Account</span>
            </Link>
            ) : <AccountMenu viewer={viewer} />}
            <Link href="/help" className={`${ICON_BTN} hidden !w-auto gap-2 !px-4 lg:flex`} aria-label="Help" title="Help">
              <Icon name="help" />
              <span className="hidden text-sm font-bold lg:inline">Help</span>
            </Link>
            <Link href="/cart" className={`${ICON_BTN} lg:!w-auto lg:gap-2 lg:!px-4`} aria-label={cartCount ? `Cart, ${cartCount} items` : "Cart"} title="Cart">
              <Icon name="cart" />
              <span className="hidden text-sm font-bold lg:inline">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-spark px-1 font-display text-[11px] font-extrabold text-[#1A1208]">{cartCount}</span>
              )}
            </Link>
          </div>
        </div>
        <nav className="hidden border-b border-line bg-panel lg:block" aria-label="Main">
          <div className="hsb mx-auto flex max-w-[105rem] flex-nowrap gap-6 overflow-x-auto whitespace-nowrap px-4 py-3 text-sm font-bold sm:px-8 [&>*]:shrink-0">
            {HEADER_SYSTEMS.map((c) => (
              <Link key={c} href={`/cat/${encodeURIComponent(c)}`} className="inline-flex items-center gap-1.5">
                <Icon name={SYSTEM_ICONS[c] ?? "package"} size={16} />
                {c}
              </Link>
            ))}
            <Link href="/categories" className="inline-flex items-center gap-1.5 text-brand">All categories</Link>
            <span className="flex-1" />
            <Link href="/flash" className="text-spark">Flash sales</Link>
            <Link href="/offers" className="text-brand">Make an offer</Link>
            <Link href="/compare">Compare sellers</Link>
            <Link href="/bulk">Bulk quotes</Link>
            <Link href="/sellers">Sellers</Link>
            <Link href="/advertise">Spotlight</Link>
            <Link href="/seller" className="text-brand">Sell on Tòrkárà</Link>
          </div>
        </nav>
      </header>

      {menu && (
        <>
          <div className="fixed inset-0 z-[54] lg:hidden" style={{ background: "rgba(11,27,77,.45)", backdropFilter: "blur(3px)" }} onClick={close} />
          <aside
            id="site-drawer"
            ref={drawerRef}
            tabIndex={-1}
            role="dialog"
            aria-label="Site menu"
            className="fixed inset-y-0 left-0 z-[55] flex w-[320px] max-w-[88vw] flex-col overflow-y-auto bg-panel p-5 outline-none lg:hidden"
            style={{ boxShadow: "24px 0 60px rgba(11,27,77,.25)" }}
          >
            <div className="mb-4 flex items-center justify-between">
              <Link href="/" onClick={close} className="font-display text-2xl font-extrabold text-brand" aria-label="Tòrkárà home">
                Tòrkárà<span className="text-spark">.</span>
              </Link>
              <button className="flex h-10 w-10 items-center justify-center rounded-full border border-line hover:bg-tint" onClick={close} aria-label="Close menu">
                <Icon name="close" size={18} />
              </button>
            </div>
            <div className="rounded-2xl p-4 text-white" style={{ background: "linear-gradient(120deg,#0B1B4D,#275EED)" }}>
              <b className="font-display text-lg">Welcome to Tòrkárà</b>
              <p className="mt-1 text-sm" style={{ color: "#C9D4F5" }}>Sign in to track orders, make offers and message sellers.</p>
              <div className="mt-3 flex gap-2">
                <Link href="/signin" onClick={close} className="btn bs sm flex-1">Sign in</Link>
                <Link href="/signup" onClick={close} className="btn sm flex-1" style={{ background: "rgba(255,255,255,.14)", color: "#fff" }}>Sign up</Link>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {QUICK_TILES.map(([ic, t, h, bg, fg]) => (
                <Link key={h} href={h} onClick={close} className="flex flex-col gap-2 rounded-2xl p-3.5 text-sm font-bold" style={{ background: bg, color: "#0B1B4D" }}>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white" style={{ color: fg }}>
                    <Icon name={ic} size={18} />
                  </span>
                  {t}
                </Link>
              ))}
            </div>
            <div className="mb-1 mt-5 flex items-center justify-between gap-2 px-2">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-muted">Shop by category</p>
              <Link href="/categories" onClick={close} className="text-[12px] font-extrabold text-brand hover:underline">All categories</Link>
            </div>
            {HEADER_SYSTEMS.map((c) => (
              <DrawerRow key={c} icon={SYSTEM_ICONS[c] ?? "package"} label={c} href={`/cat/${encodeURIComponent(c)}`} onNavigate={close} />
            ))}
            <p className="mb-1 mt-4 px-2 text-[11px] font-extrabold uppercase tracking-wider text-muted">More</p>
            <DrawerRow icon="badge-check" label="Verified sellers" href="/sellers" onNavigate={close} />
            <DrawerRow icon="chat" label="Help Center" href="/help" onNavigate={close} />
            <DrawerRow icon="megaphone" label="Spotlight" href="/advertise" onNavigate={close} />
            <div className="mt-auto pt-5">
              <Link href="/seller" onClick={close} className="btn bs go w-full">Sell on Tòrkárà</Link>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
