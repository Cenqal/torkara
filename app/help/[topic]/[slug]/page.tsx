import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { Icon } from "@/components/ui/Icon";
import { LinkButton, PendingButton } from "@/components/ui/primitives";
import { ArticleBody } from "@/components/content/ArticleBody";
import { HELP_ARTICLES, HELP_TOPICS } from "@/lib/content/help";

export default async function HelpArticlePage({ params }: { params: Promise<{ topic: string; slug: string }> }) {
  const { topic, slug } = await params;
  const a = HELP_ARTICLES.find((x) => x[0] === slug && x[1] === topic);
  const t = HELP_TOPICS.find((x) => x[0] === topic);
  if (!a || !t) notFound();
  const rel = HELP_ARTICLES.filter((x) => x[1] === topic && x[0] !== slug).slice(0, 4);
  return (
    <SiteShell>
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_280px]">
        <article className="min-w-0 space-y-5">
          <nav className="text-sm text-muted">
            <Link href="/help" className="font-bold text-brand">Help Center</Link>{" "}
            <span className="mx-0.5 inline-block align-middle"><Icon name="chevron-right" size={14} /></span>{" "}
            <Link href={`/help/${topic}`} className="font-bold text-brand">{t[1]}</Link>
          </nav>
          <h1 className="font-display text-2xl font-extrabold sm:text-3xl">{a[2]}</h1>
          <p className="text-muted">{a[3]}</p>
          <div className="pn"><ArticleBody lines={a[4]} /></div>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="font-bold">Was this article helpful?</span>
            <PendingButton tone="outline" small>Yes</PendingButton>
            <PendingButton tone="outline" small>No</PendingButton>
          </div>
          <div className="pn !border-0 !bg-tint">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <span className="text-sm">Still stuck? Our team can help.</span>
              <LinkButton href="/contact" tone="brand" small>Contact us</LinkButton>
            </div>
          </div>
        </article>
        <aside>
          <div className="pn">
            <h2 className="mb-2 font-display font-bold">More in {t[1]}</h2>
            {rel.map((r) => (
              <Link key={r[0]} className="block border-t border-line py-2.5 text-sm first:border-0" href={`/help/${r[1]}/${r[0]}`}>{r[2]}</Link>
            ))}
          </div>
        </aside>
      </div>
    </SiteShell>
  );
}
