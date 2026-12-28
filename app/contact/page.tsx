import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Icon } from "@/components/ui/Icon";
import { PageHead, PendingButton } from "@/components/ui/primitives";

export const metadata = { title: "Contact us | Tòrkárà" };

const TOPICS = ["Order help", "Offers or bulk quote", "Wallet or PIN", "Return or refund", "Selling", "Something else"];
const HELP = [
  ["search", "Search the Help Center", "Find answers to common questions, platform guides, and information about using Tòrkárà.", "Visit Help Center", "/help"],
  ["truck", "Track an Order", "Check the progress of your delivery using your Tòrkárà order number.", "Track an Order", "/track"],
  ["scale", "Report an Order Problem", "Having a problem with an order? Visit Tòrkárà Disputes to learn how to report and resolve order-related issues.", "Visit Disputes", "/resolution"],
] as const;

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHead eyebrow="SUPPORT" title="Contact us" sub="Tell us what you need and we will reply within 24 hours." icon="chat" />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <form className="pn" aria-describedby="contact-note">
          <label className="block text-sm text-muted">Your name<input className="fld" type="text" placeholder="Your full name" autoComplete="name" /></label>
          <label className="mt-3 block text-sm text-muted">Email<input className="fld" type="email" placeholder="you@example.com" autoComplete="email" /></label>
          <label className="mt-3 block text-sm text-muted">Topic<select className="fld">{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></label>
          <label className="mt-3 block text-sm text-muted">Order number (optional)<input className="fld" type="text" placeholder="e.g. TKR-ORD-2026-000123" /></label>
          <label className="mt-3 block text-sm text-muted">Message<textarea rows={5} className="fld" /></label>
          <PendingButton className="mt-4" title="Sending messages is available when the support service is connected">Send message</PendingButton>
          <p id="contact-note" className="mt-3 text-xs text-muted">Sending is switched on when the support service is connected. Until then, write to support@torkara.com.</p>
        </form>
        <div className="space-y-5">
          <div className="pn">
            <h2 className="font-display font-bold">Other Ways to Get Help</h2>
            <div className="mt-3 divide-y divide-line">
              {HELP.map(([i, t, d, l, h]) => (
                <div key={t} className="flex gap-3 py-4 first:pt-0 last:pb-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-tint text-brand"><Icon name={i} size={22} /></span>
                  <div className="min-w-0 flex-1">
                    <b className="block">{t}</b>
                    <p className="mt-1 text-sm text-muted">{d}</p>
                    <Link href={h} className="btn bl sm mt-3">{l}</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="pn">
            <h2 className="font-display font-bold">Email Support</h2>
            <p className="mt-2 text-sm text-muted">Write to us and we will reply within 24 hours.</p>
            <p className="mt-2 break-all font-bold">support@torkara.com</p>
            <a className="btn bb sm mt-3" href="mailto:support@torkara.com"><Icon name="mail" size={16} /> Email support</a>
            <p className="mt-4 text-xs text-muted">
              Other contacts: general enquiries <a className="font-extrabold text-brand" href="mailto:hello@torkara.com">hello@torkara.com</a> · privacy <a className="font-extrabold text-brand" href="mailto:privacy@torkara.com">privacy@torkara.com</a> · terms <a className="font-extrabold text-brand" href="mailto:terms@torkara.com">terms@torkara.com</a>
              <br />Legal matters (Cenqal Limited) <a className="font-extrabold text-brand" href="mailto:legal@cenqal.com">legal@cenqal.com</a> · <a className="font-extrabold text-brand" href="mailto:compliance@cenqal.com">compliance@cenqal.com</a>
              <br />Business hours: Monday to Saturday, 8 AM to 6 PM (WAT)
            </p>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
