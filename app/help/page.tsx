import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { IconBox, LinkButton } from "@/components/ui/primitives";
import { HelpSearch } from "@/components/content/HelpSearch";
import { HELP_ARTICLES, HELP_TOPICS, POPULAR_ARTICLES, TOPIC_ICONS } from "@/lib/content/help";

export const metadata = { title: "Help Center | Tòrkárà" };

export default function HelpPage() {
  const popular = POPULAR_ARTICLES.map((s) => HELP_ARTICLES.find((a) => a[0] === s)).filter((a): a is NonNullable<typeof a> => !!a);
  return (
    <SiteShell>
      <div className="space-y-8">
        <section className="rounded-[28px] bg-navy p-6 text-center text-white md:p-12">
          <h1 className="font-display text-3xl font-extrabold md:text-4xl">How can we help?</h1>
          <p className="mt-2 text-[#C9D4F5]">Search {HELP_ARTICLES.length} articles or browse by topic.</p>
          <HelpSearch />
        </section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HELP_TOPICS.map((t) => (
            <Link key={t[0]} className="pn" href={`/help/${t[0]}`}>
              <IconBox name={TOPIC_ICONS[t[0]] ?? "book"} />
              <b>{t[1]}</b>
              <p className="text-sm text-muted">{t[2]}</p>
              <p className="mt-2 text-xs font-bold text-brand">{HELP_ARTICLES.filter((a) => a[1] === t[0]).length} articles</p>
            </Link>
          ))}
        </div>
        <div className="pn">
          <h2 className="mb-2 font-display text-xl font-extrabold">Popular articles</h2>
          {popular.map((a) => (
            <Link key={a[0]} href={`/help/${a[1]}/${a[0]}`} className="flex justify-between gap-3 border-t border-line py-3 text-sm">
              <span>{a[2]}</span>
              <span className="font-extrabold text-brand">Read</span>
            </Link>
          ))}
        </div>
        <div className="pn !border-0 !bg-tint">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display font-bold">Still need help?</h3>
              <p className="text-sm text-muted">Our team replies within 24 hours.</p>
            </div>
            <LinkButton href="/contact">Contact support</LinkButton>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
