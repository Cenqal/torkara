import { SiteShell } from "@/components/layout/SiteShell";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/primitives";
export const metadata = { title: "Order placed | Tòrkárà" };
/** Confirmation screen. It shows the order details once the orders service supplies them. */
export default function DonePage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-xl space-y-4 py-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white"><Icon name="check" size={34} /></div>
        <h1 className="font-display text-3xl font-extrabold">Order placed. Thank you!</h1>
        <div className="pn !bg-tint text-left"><b className="flex items-center gap-2"><Icon name="shield" size={18} />Protected by Tòrkárà Shield</b><p className="text-sm text-muted">Your payment is protected. Sellers are paid after you confirm the parts fit, or 5 days after delivery is confirmed.</p></div>
        <div className="flex justify-center gap-3"><LinkButton href="/dashboard/buyer/orders">Track my order</LinkButton><LinkButton href="/" tone="outline">Keep shopping</LinkButton></div>
      </div>
    </SiteShell>
  );
}
