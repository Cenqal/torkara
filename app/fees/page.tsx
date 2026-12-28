import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead, LinkButton } from "@/components/ui/primitives";
import { PayoutEstimator } from "@/components/content/PayoutEstimator";
import { COMMISSION_RATE, SERVICE_VAT_RATE } from "@/lib/content/policy";

export const metadata = { title: "Fees | Tòrkárà" };

function Card({ eyebrow, title, children, wide }: { eyebrow: string; title: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={`pn ${wide ? "md:col-span-2" : ""}`}>
      <p className="font-display text-sm font-bold text-brand">{eyebrow}</p>
      <h2 className="mt-1 font-display text-2xl font-extrabold">{title}</h2>
      {children}
    </div>
  );
}

export default function FeesPage() {
  return (
    <SiteShell>
      <div className="space-y-8">
        <PageHead eyebrow="FEES" title="Simple, transparent pricing. No surprises." sub="We earn a commission on each completed sale, taken automatically, so we only earn when you do. Here is exactly what is charged and when." icon="receipt" />
        <div className="grid gap-5 md:grid-cols-2">
          <div className="pn md:col-span-2">
            <p className="font-display text-sm font-bold text-brand">Sales commission</p>
            <h2 className="mt-1 font-display text-4xl font-extrabold text-spark">{COMMISSION_RATE}% commission on every sale.</h2>
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed">Tòrkárà takes this percentage of the final item price on each completed sale. It is deducted automatically when the order is released to your wallet, so there is nothing to invoice or pay separately. It applies to merchants, distributors and individual sellers, and it is taken from your proceeds, never added to the price the buyer pays.</p>
            <PayoutEstimator rate={COMMISSION_RATE} vat={SERVICE_VAT_RATE} />
            <ul className="mt-5 list-disc space-y-1 pl-5 text-sm text-muted">
              <li>Calculated on the item price only. Delivery charges and VAT are not included.</li>
              <li>VAT on Tòrkárà’s commission is a government tax, added on top of the commission and deducted with it. It is reversed if the order is refunded.</li>
              <li>Taken only when the order is completed. If an order is refunded or cancelled, no commission is taken.</li>
              <li>The rate that applies is the rate in force when the order was placed. We tell you before a new rate takes effect.</li>
              <li>This is an estimate. Any promotion you fund yourself comes off your payout and is shown on the order.</li>
            </ul>
          </div>
          <Card eyebrow="Your store" title="Open once you are verified.">
            <p className="mt-3 text-[15px] leading-relaxed">Open your digital storefront, list products and manage your store. Verified merchants and distributors can start selling right away.</p>
          </Card>
          <Card eyebrow="Payment and withdrawal fees" title="Always shown before you confirm.">
            <p className="mt-3 text-[15px] leading-relaxed">Any payment processing or withdrawal fee is shown before you confirm a payment or withdrawal.</p>
          </Card>
          <Card eyebrow="Sponsored advertising" title="Pay only when you choose to promote.">
            <p className="mt-3 text-[15px] leading-relaxed">Want more visibility? Promote your products within Tòrkárà and reach customers beyond your existing audience.</p>
            <div className="mt-4"><LinkButton href="/advertise" tone="outline" small>See advertising</LinkButton></div>
          </Card>
          <Card wide eyebrow="Value Added Tax (VAT)" title="Applicable government taxes, clearly stated.">
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed">VAT is a statutory government tax. It is not a Tòrkárà platform fee and it is not Tòrkárà revenue. There are two separate kinds, always shown apart from the amount they apply to.</p>
            <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed">
              <li><b>VAT on products.</b> If a seller is VAT-registered, VAT is added to the price of their parts at checkout. The buyer pays it, and it is released to the seller with their payout so they can remit it.</li>
              <li><b>VAT on Tòrkárà’s services.</b> Our commission and advertising fees are stated before VAT. VAT at the national rate (currently {SERVICE_VAT_RATE}%) is added on top and shown as its own line. For the commission, it is deducted from your proceeds together with the commission. For advertising, it is added to the amount charged to your wallet. Tòrkárà remits this VAT to the tax authority.</li>
            </ul>
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed">Commission is never calculated on VAT. If an order or advertising payment is refunded, the related VAT is reversed with it.</p>
          </Card>
        </div>
        <section className="rounded-[28px] bg-brand p-6 text-white md:p-10">
          <h2 className="font-display text-2xl font-extrabold md:text-3xl">Our promise</h2>
          <p className="mt-3 text-lg">No hidden platform charges. One clear commission, taken automatically. No mandatory advertising payments.</p>
          <p className="mt-2">Just a marketplace built to help your business grow.</p>
          <p className="mt-5 font-display text-xl font-extrabold">Your store. Your sales. Your earnings.</p>
          <div className="mt-6"><LinkButton href="/seller/register" className="go">Start sign-up</LinkButton></div>
        </section>
      </div>
    </SiteShell>
  );
}
