import { SiteShell } from "@/components/layout/SiteShell";
import { EmptyState, LinkButton } from "@/components/ui/primitives";

export const metadata = { title: "Cart | Tòrkárà" };

export default function CartPage() {
  return (
    <SiteShell>
      <EmptyState icon="cart" title="Your cart is empty" text="Add a part and it will show up here." cta={<LinkButton href="/">Browse parts</LinkButton>} />
    </SiteShell>
  );
}
