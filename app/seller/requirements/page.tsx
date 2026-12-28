import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead, LinkButton } from "@/components/ui/primitives";
import { COUNTRY_CODES, KYB_REQUIREMENTS, KYB_REVIEWED } from "@/lib/content/kyb";

export const metadata = { title: "Seller verification requirements | Tòrkárà" };

const flag = (code?: string) => (code ? code.toUpperCase().replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0))) : "");
const slug = (n: string) => "k-" + n.replace(/\W+/g, "-");

export default function RequirementsPage() {
  return (
    <SiteShell>
      <div className="space-y-6">
        <PageHead eyebrow="SELLER CENTER" title="Seller verification by country" sub={`Every country has its own business registry and ID rules. Pick your business country to see exactly what you will need for KYB (your business) and KYC (the owner). Reviewed ${KYB_REVIEWED}.`} icon="badge-check" />
        <nav className="hrow flex gap-2" aria-label="Countries">
          {KYB_REQUIREMENTS.map((k) => (
            <a key={k[0]} href={`#${slug(k[0])}`} className="rounded-full border border-line bg-panel px-3 py-1.5 text-sm font-bold">{flag(COUNTRY_CODES[k[0]])} {k[0]}</a>
          ))}
        </nav>
        <div className="grid gap-5 lg:grid-cols-2">
          {KYB_REQUIREMENTS.map((k) => (
            <div key={k[0]} id={slug(k[0])} className="pn scroll-mt-40">
              <h2 className="font-display text-xl font-extrabold">{flag(COUNTRY_CODES[k[0]])} {k[0]}</h2>
              <p className="text-sm text-muted">Registry: {k[1]}</p>
              <h3 className="mt-3 font-bold">Business documents (KYB)</h3>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">
                {k[2].map((d, i) => (
                  <li key={i}>{d[1]}{d[2] === 1 ? " · registered companies" : d[2] === 2 ? " · business names and sole traders" : ""}{d[3] ? " · if you have one" : ""}</li>
                ))}
              </ul>
              <h3 className="mt-3 font-bold">Owner identity (KYC)</h3>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">
                <li>One of: {k[3].join("; ")}</li>
                <li>A selfie for the identity check</li>
                <li>Proof of address (utility bill or bank statement, not older than 3 months)</li>
                {k[4].map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted">Requirements can change and we may ask for more information. Distributors also provide an import or wholesale licence, or authorised-dealer or supplier agreements.</p>
        <LinkButton href="/seller/register">Start sign-up</LinkButton>
      </div>
    </SiteShell>
  );
}
