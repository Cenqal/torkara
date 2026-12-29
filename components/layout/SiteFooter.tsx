import Link from "next/link";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { CookieSettingsButton } from "./CookieBanner";
import { FOOTER_COLUMNS, FOOTER_LEGAL, SOCIALS } from "@/lib/content/site";

export function SiteFooter() {
  const cols = Object.entries(FOOTER_COLUMNS);
  return (
    <footer className="mt-12 bg-navy pb-10 pt-[4.5rem] text-sm text-[#C9D4F5]">
      <div className="mx-auto grid max-w-[105rem] grid-cols-2 gap-x-6 gap-y-10 px-4 sm:px-8 md:grid-cols-3 md:gap-x-10 lg:grid-cols-[1fr_auto_auto_auto_auto] lg:gap-x-14 xl:gap-x-20">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <p className="font-display text-2xl font-extrabold text-white">
            Tòrkárà<span className="text-spark">.</span>
          </p>
          <p className="mt-3 max-w-xs">Genuine and aftermarket spare parts for cars and bikes, from verified merchants and distributors.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {SOCIALS.map(([label, icon, href]) => (
              <a key={icon} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Tòrkárà on ${label}`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10">
                <BrandIcon name={icon} />
              </a>
            ))}
          </div>
        </div>
        {cols.map(([title, links], n) => (
          <div key={title} className={`${n === cols.length - 1 && cols.length % 2 ? "col-span-2 md:col-span-1" : ""} lg:min-w-[10rem]`}>
            <p className="mb-3 font-display font-bold text-white">{title}</p>
            <div>
              {links.map(([label, href]) => (
                <Link key={label} className="block py-1" href={href}>{label}</Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-8 flex max-w-[105rem] flex-col justify-between gap-3 border-t border-white/15 px-4 pt-5 sm:flex-row sm:items-center sm:px-8">
        <span>© Tòrkárà. All rights reserved.</span>
        <span className="flex flex-wrap gap-x-5 gap-y-2">
          {FOOTER_LEGAL.map(([label, slug]) => (
            <Link key={slug} href={`/legal/${slug}`}>{label}</Link>
          ))}
          <CookieSettingsButton className="hover:underline" />
        </span>
      </div>
    </footer>
  );
}
