import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead, Panel, LinkButton } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Tòrkárà Disputes | Tòrkárà" };

const STEPS = ["Sign in to your account", "Select the relevant order", "Report the problem and add evidence", "The merchant gets to respond", "Tòrkárà reviews the case", "You receive the decision"];
const REPORTS: readonly [string, string][] = [
  ["Item not received", "truck"], ["Wrong item delivered", "package"], ["Counterfeit or suspected counterfeit part", "flag"], ["Defective or damaged part", "settings"],
  ["Part does not match its description", "search"], ["Fitment or compatibility problem", "car"], ["Other order-related problems", "chat"],
];
const GOOD: readonly [string, string][] = [
  ["How Tòrkárà Shield protects you", "Your payment is protected by Tòrkárà Shield while the 5-day fitment window runs. If you report a problem in that time, the payment stays protected while the case is reviewed. Eligible purchases only."],
  ["What evidence you may need", "Photos of the part, its packaging and the shipping label. The part number printed on the item. Photos of any damage from several angles. Your vehicle details for fitment problems. Screenshots of the listing or your messages with the merchant."],
  ["What happens after you submit", "Your case gets a reference. The merchant is notified and given the chance to reply. Our team then reviews the evidence and both sides, and may ask you for more information. You see the decision, and the reason for it, in your case."],
];

export default function ResolutionPage() {
  return (
    <SiteShell>
      <PageHead eyebrow="DISPUTES" title="Tòrkárà Disputes" sub="Having a problem with an order? We’re here to help you find a resolution." icon="scale"
        cta={<><LinkButton href="/dashboard/buyer/resolution">Go to Disputes</LinkButton><p className="w-full text-sm" style={{ color: "#C9D4F5" }}>After you sign in, we take you straight to Disputes.</p></>} />
      <div className="space-y-5">
        <p className="max-w-3xl text-[15px] text-muted">Report a problem with an order and we bring you and the merchant together in one private place, review the evidence fairly, and tell you the decision.</p>
        <div className="grid gap-5 lg:grid-cols-2">
          <Panel>
            <h2 className="font-display font-bold">How it works</h2>
            <ol className="mt-4 space-y-3">{STEPS.map((t, i) => <li key={t} className="flex items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tint font-display font-extrabold text-brand">{i + 1}</span><span className="text-sm font-bold">{t}</span></li>)}</ol>
          </Panel>
          <Panel>
            <h2 className="font-display font-bold">What you can report</h2>
            <ul className="mt-4 space-y-2.5">{REPORTS.map(([t, ic]) => <li key={t} className="flex items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tint text-brand"><Icon name={ic} size={18} /></span><span className="text-sm font-bold">{t}</span></li>)}</ul>
          </Panel>
        </div>
        <Panel>
          <h2 className="font-display font-bold">Good to know</h2>
          <div className="mt-1">
            {GOOD.map(([t, b]) => (
              <details key={t} className="group border-t border-line first:border-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-display font-bold">{t}<span className="text-brand transition group-open:rotate-90"><Icon name="chevron-right" size={18} /></span></summary>
                <div className="pb-4 text-[15px] leading-relaxed text-muted">{b}</div>
              </details>
            ))}
          </div>
        </Panel>
      </div>
    </SiteShell>
  );
}
