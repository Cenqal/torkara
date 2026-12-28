import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { Icon } from "@/components/ui/Icon";
import { HELP_ARTICLES, HELP_TOPICS } from "@/lib/content/help";

export default async function HelpTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const t = HELP_TOPICS.find((x) => x[0] === topic);
  if (!t) notFound();
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl space-y-6">
        <nav className="text-sm text-muted">
          <Link href="/help" className="font-bold text-brand">Help centre</Link>{" "}
          <span className="mx-0.5 inline-block align-middle"><Icon name="chevron-right" size={14} /></span> {t[1]}
        </nav>
        <h1 className="font-display text-2xl font-extrabold sm:text-3xl">{t[1]}</h1>
        <p className="text-muted">{t[2]}</p>
        <div className="pn">
          {HELP_ARTICLES.filter((a) => a[1] === topic).map((a) => (
            <Link key={a[0]} className="block border-t border-line py-3 first:border-0" href={`/help/${a[1]}/${a[0]}`}>
              <b>{a[2]}</b>
              <span className="block text-sm text-muted">{a[3]}</span>
            </Link>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
