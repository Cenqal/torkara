import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Two-column auth layout shared by every sign-in and sign-up page.
 * On large screens the hero is fixed to the viewport and always the same size.
 * `scrollRight` (buyer sign up and sign in) makes only the right-hand column scroll; other pages scroll normally.
 */
export function AuthFrame({
  asideTitle, asideText, pills, eyebrow, title, sub, back, children, mobileOnlyHeader = true, asideExtra, headerExtra, footLink, wide, scrollRight, deskHeading = true,
}: {
  asideTitle: string; asideText: string; pills: string[]; eyebrow: string; title: string; sub: string;
  back: { href: string; label: string }; children: ReactNode; mobileOnlyHeader?: boolean; asideExtra?: ReactNode; headerExtra?: ReactNode; footLink?: ReactNode; wide?: boolean; scrollRight?: boolean; deskHeading?: boolean;
}) {
  return (
    <div className={`mx-auto min-h-screen max-w-[93rem] lg:grid lg:grid-cols-2 lg:gap-8 lg:p-6 ${scrollRight ? "lg:h-screen lg:min-h-0 lg:overflow-hidden" : ""}`}>
      <aside className="phd relative hidden flex-col justify-between overflow-hidden rounded-[28px] bg-navy p-10 text-white lg:sticky lg:top-6 lg:flex lg:h-[calc(100vh-3rem)] lg:self-start">
        <Link href="/" className="font-display text-2xl font-extrabold text-white">Tòrkárà<span className="text-spark">.</span></Link>
        <div>
          <p className="font-display text-xs font-bold tracking-widest" style={{ color: "#FFB27A" }}>{eyebrow}</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold leading-tight xl:text-5xl">{asideTitle}</h1>
          <p className="mt-4 text-lg" style={{ color: "#C9D4F5" }}>{asideText}</p>
          {asideExtra}
        </div>
        <div className="flex flex-wrap items-center gap-2">{pills.map((p) => <span key={p} className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold">{p}</span>)}{footLink}</div>
      </aside>
      <div className={`flex min-w-0 flex-col ${scrollRight ? "lg:h-[calc(100vh-3rem)] lg:overflow-y-auto lg:pr-2" : "lg:justify-center"}`}>
        <header className={`phd relative overflow-hidden bg-navy text-white ${mobileOnlyHeader ? "lg:hidden" : ""}`}>
          <div className="mx-auto max-w-xl px-4 pt-5 sm:px-6">
            <div className="flex items-center justify-between">
              <Link href="/" className="font-display text-2xl font-extrabold text-white">Tòrkárà<span className="text-spark">.</span></Link>
              <Link href={back.href} className="rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-bold text-white">{back.label}</Link>
            </div>
          </div>
          <div className="mx-auto max-w-xl px-4 pb-14 pt-6 sm:px-6">
            <p className="font-display text-xs font-bold tracking-widest" style={{ color: "#FFB27A" }}>{eyebrow}</p>
            <h2 className="mt-1 font-display text-3xl font-extrabold leading-tight">{title}</h2>
            <p className="mt-2 text-sm" style={{ color: "#C9D4F5" }}>{sub}</p>
            {headerExtra}
          </div>
        </header>
        <main className={`relative mx-auto -mt-8 w-full max-w-xl px-4 pb-10 sm:px-6 lg:mt-0 ${wide ? "lg:max-w-xl" : "lg:max-w-md"} lg:px-0 lg:pb-0 ${scrollRight ? "lg:my-auto lg:py-6" : ""}`}>
          {mobileOnlyHeader && deskHeading && (
            <div className="mb-6 hidden lg:block">
              <p className="font-display text-xs font-bold tracking-widest text-spark">{eyebrow}</p>
              <h2 className="mt-1 font-display text-3xl font-extrabold leading-tight">{title}</h2>
              <p className="mt-2 text-muted">{sub}</p>
            </div>
          )}
          <div className="pn !p-5 sm:!p-7 lg:!border-0 lg:!bg-transparent lg:!p-0 lg:!shadow-none">{children}</div>
        </main>
      </div>
    </div>
  );
}
