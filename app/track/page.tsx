import { SiteShell } from "@/components/layout/SiteShell";
import { TrackLookup } from "@/components/content/TrackLookup";

export const metadata = { title: "Track an order | Tòrkárà" };

export default function TrackPage() {
  return <SiteShell><TrackLookup /></SiteShell>;
}
