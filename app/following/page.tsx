import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead, EmptyState, LinkButton } from "@/components/ui/primitives";

export const metadata = { title: "Following | Tòrkárà" };

export default function FollowingPage() {
  return (
    <SiteShell>
      <PageHead eyebrow="FOLLOWING" title="From stores you follow" sub="Parts from the merchants and distributors you follow." icon="heart" />
      <EmptyState as="h2" icon="store" title="Nothing here yet" text="Follow a store to see its parts in this feed." cta={<LinkButton href="/sellers" tone="spark">Find stores to follow</LinkButton>} />
    </SiteShell>
  );
}
