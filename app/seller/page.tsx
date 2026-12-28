import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Icon } from "@/components/ui/Icon";
import { VerifiedTick, SectionHead } from "@/components/ui/primitives";
import { HELP_ARTICLES } from "@/lib/content/help";
import { COMMISSION_RATE } from "@/lib/content/policy";

export const metadata = { title: "Seller Center | Tòrkárà" };

const BENEFITS = [
  ["Your own storefront", "Open your storefront and start selling as soon as you are verified."],
  ["One simple commission", `Tòrkárà takes a ${COMMISSION_RATE}% commission on each completed sale. It is deducted automatically, so there is nothing to invoice or chase.`],
  ["You set your price", "You set the price. Your proceeds are the price less the commission, shown on every sale."],
] as const;
const WHY = [
  ["Buyers who are ready", "Buyers search by part number, vehicle type, system, make, model and year, so they arrive with intent."],
  ["Sell your way", "List a Normal product at a fixed price, or open it to Negotiation. Buyers send offers and you accept, reject or counter."],
  ["Promote your parts", "Run product discounts, store-wide offers and flash sales. You set the discount, up to 50% off. Tòrkárà reviews flash-sale entries."],
  ["Advertise with approval first", "Apply for a homepage, category or search banner. The fee is taken from your wallet only after Tòrkárà approves it."],
  ["Know who pays for a discount", "Your own promotions come off your payout. In Tòrkárà-funded campaigns, Tòrkárà covers its share and you only cover yours."],
  ["Paid safely", "Each payment is protected for five days after delivery, then the seller’s proceeds are released."],
] as const;
const HOW = [["Sign up", "Create your seller account."], ["Verify business", "KYB checks on your documents."], ["List parts", "Add the vehicle type, system category and price."], ["Get paid", "Withdraw from your wallet."]] as const;
const CHECKS = ["Business name and country", "Address and contact", "Verification documents", "Where you ship"];

export default function SellerCenterPage() {
  return (
    <SiteShell>
      <div className="space-y-10">
        <section className="phd relative grid items-center gap-8 overflow-hidden rounded-[28px] bg-navy p-6 text-white md:p-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <span className="rounded-full bg-spark px-3 py-1 text-[11px] font-extrabold text-[#1A1208]">FOR PARTS SELLERS</span>
            <h1 className="my-4 font-display text-3xl font-extrabold leading-tight md:text-5xl">Turn your shelf into a storefront.</h1>
            <p className="text-lg text-[#C9D4F5]">Reach buyers, mechanics and fleets. Sell at a fixed price or take offers, run your own promotions, get paid into your wallet and earn your blue or gold tick.</p>
          </div>
          <div className="rounded-[24px] bg-panel p-6 text-ink">
            <h2 className="font-display text-xl font-extrabold">Open your store, one question at a time</h2>
            <p className="my-2 text-sm text-muted">10 short questions. Your progress saves as you go, so you can finish later.</p>
            <ul className="mb-4 space-y-1 text-sm">
              {CHECKS.map((c) => (
                <li key={c} className="flex items-center gap-2"><span className="text-brand"><Icon name="check" size={16} /></span>{c}</li>
              ))}
            </ul>
            <Link href="/seller/register" className="btn bs go w-full">Start sign-up</Link>
            <p className="mt-3 text-center text-sm text-muted">Already selling? <Link href="/seller/login" className="font-extrabold text-brand">Sign in to Seller Center</Link></p>
          </div>
        </section>
        <section className="grid gap-5 md:grid-cols-3">
          {BENEFITS.map(([t, d]) => (
            <div key={t} className="pn !border-brand/30 !bg-tint"><b className="font-display text-xl text-brand">{t}</b><p className="mt-1 text-sm">{d}</p></div>
          ))}
        </section>
        <section>
          <SectionHead title="Why sell on Tòrkárà" />
          <div className="grid gap-5 md:grid-cols-3">
            {WHY.map(([t, d]) => (<div key={t} className="pn"><h3 className="font-display font-bold">{t}</h3><p className="text-sm text-muted">{d}</p></div>))}
          </div>
        </section>
        <section>
          <SectionHead title="How it works" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW.map(([t, d], i) => (<div key={t} className="pn"><b className="font-display text-spark">{i + 1}</b><h3 className="font-display font-bold">{t}</h3><p className="text-sm text-muted">{d}</p></div>))}
          </div>
          <p className="mt-4 text-sm text-muted">Before you start, see the <Link href="/seller/requirements" className="font-extrabold text-brand">verification documents needed in your country</Link>.</p>
        </section>
        <section>
          <SectionHead title="Seller questions" />
          <div className="space-y-3">
            {HELP_ARTICLES.filter((a) => a[1] === "selling-on-torkara").map((a) => (
              <details key={a[0]} className="pn">
                <summary className="cursor-pointer font-bold">{a[2]}</summary>
                <p className="mt-2 text-sm text-muted">{a[3]} <Link className="font-extrabold text-brand" href={`/help/${a[1]}/${a[0]}`}>Read the full article</Link></p>
              </details>
            ))}
          </div>
        </section>
        <section>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="pn"><span className="inline-flex items-center gap-2"><VerifiedTick kind="merchant" /><b>Blue tick · Merchants</b></span><p className="text-sm text-muted">For verified shops and workshops.</p></div>
            <div className="pn !bg-[#FFF7DC] text-[#0B1B4D]"><span className="inline-flex items-center gap-2"><VerifiedTick kind="distributor" /><b>Gold tick · Distributors</b></span><p className="text-sm text-muted">For verified wholesale suppliers.</p></div>
          </div>
          <p className="mt-4 text-sm text-muted">Tòrkárà takes a {COMMISSION_RATE}% commission on each completed sale, deducted automatically. <Link href="/fees" className="font-extrabold text-brand">See all seller fees</Link></p>
        </section>
      </div>
    </SiteShell>
  );
}
