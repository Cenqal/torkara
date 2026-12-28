import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead, LinkButton } from "@/components/ui/primitives";
import { MailText } from "@/components/content/MailText";
import { CookieSettingsButton } from "@/components/layout/CookieBanner";
import { LEGAL, LEGAL_UPDATED } from "@/lib/content/legal";

export function generateStaticParams() {
  return Object.keys(LEGAL).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = LEGAL[slug];
  return { title: d ? `${d[0]} | Tòrkárà` : "Tòrkárà" };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = LEGAL[slug];
  if (!d) notFound();
  return (
    <SiteShell>
      <PageHead eyebrow={/Bulk/.test(d[0]) ? "BULK QUOTES" : "LEGAL"} title={d[0]} sub={`Last updated ${LEGAL_UPDATED}`} />
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="pn h-fit lg:sticky lg:top-40">
          <b className="font-display">On this page</b>
          {d[2].map((x, i) => (
            <a key={i} className="block py-1.5 text-sm" href={`#s${i + 1}`}>{i + 1}. {x[0]}</a>
          ))}
          <div className="mt-3 border-t border-line pt-3">
            <p className="text-xs font-bold text-muted">Other policies</p>
            {Object.entries(LEGAL).filter(([k]) => k !== slug).map(([k, v]) => (
              <Link key={k} className="block py-1 text-sm" href={`/legal/${k}`}>{v[0]}</Link>
            ))}
          </div>
        </aside>
        <div>
          <p className="mb-6 text-[15px] leading-relaxed">{d[1]}</p>
          {slug === "cookies" && (
            <div className="pn mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <span className="text-sm">Accept or reject optional cookies.</span>
              <CookieSettingsButton className="btn bb sm" />
            </div>
          )}
          {d[2].map((x, i) => (
            <section key={i} id={`s${i + 1}`} className="mb-8 scroll-mt-40">
              <h2 className="font-display text-xl font-extrabold">{i + 1}. {x[0]}</h2>
              <p className="my-3 rounded-xl bg-tint p-3 text-sm"><b>In short:</b> {x[1]}</p>
              <ol className="space-y-3 text-[15px] leading-relaxed">
                {x[2].map((c, j) => (
                  <li key={j} className="flex gap-3">
                    <span className="w-9 shrink-0 font-bold text-muted">{i + 1}.{j + 1}</span>
                    <span><MailText text={c} /></span>
                  </li>
                ))}
              </ol>
            </section>
          ))}
          <div className="pn">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <span>Questions about this document?</span>
              <LinkButton href="/contact" tone="brand">Contact us</LinkButton>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
