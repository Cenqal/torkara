import { SiteShell } from "@/components/layout/SiteShell";
import { TrackLookup } from "@/components/content/TrackLookup";

export const metadata = { title: "Track an order | Tòrkárà" };

export default async function TrackRefPage({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  return <SiteShell><TrackLookup initial={decodeURIComponent(ref)} /></SiteShell>;
}
