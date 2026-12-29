import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead, SectionHead, IconBox, LinkButton } from "@/components/ui/primitives";

export const metadata = { title: "About | Tòrkárà" };

const STAND = [
  ["Verified sellers", "Every seller passes business verification.", "badge-check"],
  ["Fair prices", "Compare sellers, make offers, request bulk quotes.", "scale"],
  ["Safe payments", "Your payment is protected until your part arrives and fits.", "shield"],
] as const;
const STEPS = [
  ["Find the part", "Search by part number, VIN or vehicle."],
  ["Pick a seller", "Compare price, delivery and ratings."],
  ["Pay safely", "Use your wallet and PIN."],
  ["Confirm it fits", "Release payment or request a return."],
] as const;

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="space-y-10">
        <PageHead eyebrow="ABOUT TÒRKÁRÀ" title="Parts for every ride, from sellers you can trust." sub="Tòrkárà connects drivers, riders, workshops and fleets with verified merchants and distributors around the world." icon="shield" />
        <section>
          <SectionHead title="What we stand for" />
          <div className="grid gap-5 md:grid-cols-3">
            {STAND.map(([t, d, ic]) => (
              <div key={t} className="pn">
                <IconBox name={ic} />
                <h3 className="font-display font-bold">{t}</h3>
                <p className="text-sm text-muted">{d}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <SectionHead title="How it works" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <div key={t} className="pn">
                <b className="font-display text-spark">{i + 1}</b>
                <h3 className="font-display font-bold">{t}</h3>
                <p className="text-sm text-muted">{d}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="flex flex-col justify-between gap-4 rounded-[28px] bg-navy p-6 text-white md:flex-row md:items-center">
          <h2 className="font-display text-2xl font-extrabold">Ready to find your parts?</h2>
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 md:w-auto md:shrink-0">
            <LinkButton href="/search" className="w-full justify-center">Browse parts</LinkButton>
            <LinkButton href="/seller" tone="outline" className="w-full justify-center">Sell on Tòrkárà</LinkButton>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
