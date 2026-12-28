import { SiteShell } from "@/components/layout/SiteShell";
import { EmptyState, LinkButton } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <SiteShell>
      <EmptyState icon="search" title="Page not found" text="The page you wanted is missing or has moved. Try a search or head back home." cta={<><LinkButton href="/">Back to home</LinkButton><LinkButton href="/help" tone="outline">Help centre</LinkButton></>} />
    </SiteShell>
  );
}
