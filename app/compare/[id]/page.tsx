import { SiteShell } from "@/components/layout/SiteShell";
import { EmptyState, LinkButton } from "@/components/ui/primitives";

export const metadata = { title: "Compare sellers | Tòrkárà" };

export default function CompareGroupPage() {
  return (
    <SiteShell>
      <EmptyState icon="scale" title="That comparison isn’t available" text="Fewer than two sellers currently offer this part." cta={<LinkButton href="/compare" tone="spark">See all parts to compare</LinkButton>} />
    </SiteShell>
  );
}
