import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead, Panel, PendingButton } from "@/components/ui/primitives";
import { formatMoney } from "@/lib/format";

export const metadata = { title: "Tòrkárà Spotlight | Tòrkárà" };

const STEPS = ["Pick a placement and a package", "Choose what you want to promote", "Review the price and your details", "Pay, or wait for Tòrkárà to approve if that placement needs it"];

export default function AdvertisePage() {
  return (
    <SiteShell>
      <div className="space-y-8">
        <PageHead eyebrow="TÒRKÁRÀ SPOTLIGHT" title="Get your parts and store seen" sub="Selling on Tòrkárà is free. Advertising is optional, and it never changes organic results. Paid placements are always labelled Sponsored." icon="megaphone" />
        <Panel>
          <h2 className="mb-3 font-display font-bold">How it works</h2>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((t, i) => (
              <li key={t} className="flex gap-3 text-sm"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand font-display font-extrabold text-white">{i + 1}</span><span>{t}</span></li>
            ))}
          </ol>
        </Panel>
        <Panel>
          <h2 className="font-display font-bold">1. Choose a placement</h2>
          <p className="mt-3 rounded-xl bg-tint p-3 text-sm">No placements are open for booking yet. Placements, packages and prices are set by Tòrkárà and appear here.</p>
        </Panel>
        <div className="grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Panel>
            <h2 className="font-display font-bold">2. Set it up</h2>
            <div className="grid gap-x-4 sm:grid-cols-2">
              <label className="mt-3 block text-sm text-muted">Package<select className="fld" disabled><option>Choose a placement first</option></select></label>
              <label className="mt-3 block text-sm text-muted">Start date<input className="fld" type="date" disabled /></label>
            </div>
            <p className="mt-3 rounded-xl bg-tint p-3 text-sm">Sign in to Seller Center as a merchant or distributor to choose your parts.</p>
          </Panel>
          <Panel className="lg:sticky lg:top-28">
            <h2 className="mb-3 font-display font-bold">Preview</h2>
            <p className="text-sm text-muted">Your preview appears here once you choose what to promote.</p>
          </Panel>
        </div>
        <Panel>
          <h2 className="font-display font-bold">3. Review and pay</h2>
          <div className="mt-3 rounded-xl bg-tint p-4 text-sm">
            {[["Placement", "—"], ["Package", "—"], ["Runs", "Choose a start date"]].map(([a, b]) => <div key={a} className="flex justify-between gap-3 py-0.5"><span className="text-muted">{a}</span><b className="text-right">{b}</b></div>)}
            <div className="mt-2 flex justify-between border-t border-line pt-2 font-display text-lg font-extrabold"><span>Total fee</span><span>{formatMoney(0)}</span></div>
          </div>
          <div className="mt-4"><PendingButton title="Booking is available when the payments and advertising services are connected">Pay and schedule</PendingButton></div>
          <p className="mt-2 text-xs text-muted">Ad payments are separate from your product sales. Fees are set by Tòrkárà and shown before you pay. Fees are stated before VAT. VAT on advertising is a government tax, added at the national rate and shown separately. It is not Tòrkárà revenue. If a payment fails the ad does not run, and a cancelled or refunded ad is credited back to your wallet.</p>
        </Panel>
      </div>
    </SiteShell>
  );
}
