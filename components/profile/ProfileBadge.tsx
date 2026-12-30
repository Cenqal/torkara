"use client";
import { Icon } from "@/components/ui/Icon";
import { Character } from "@/components/profile/Character";
import { DEFAULT_CHARACTER, useProfileLook } from "@/components/profile/ProfileContext";
import { useViewer, type ViewerKind } from "@/lib/session";

/**
 * The profile picture for whoever is logged in:
 * individual → their character · merchant / distributor → their uploaded store logo (a store placeholder until they upload one) ·
 * admin → the shield · logged out → the generic person icon.
 * Individuals are round; merchants and distributors are rounded squares.
 */
export function ProfileBadge({ kind, logoUrl, size = 32, iconSize = 22, round = false }: { kind?: ViewerKind; logoUrl?: string; size?: number; iconSize?: number; round?: boolean }) {
  const v = useViewer();
  const look = useProfileLook();
  const k = kind ?? v.kind;
  const logo = logoUrl ?? v.logoUrl;
  const box = { width: size, height: size };
  if (k === "individual") return <span className="block shrink-0 overflow-hidden rounded-full" style={box}><Character index={look.character ?? DEFAULT_CHARACTER} bg={look.background} /></span>;
  if (k === "merchant" || k === "distributor") {
    return (
      <span className={`flex shrink-0 items-center justify-center overflow-hidden bg-tint text-brand ${round ? "rounded-full" : "rounded-[22%]"}`} style={box}>
        {logo ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={logo} alt="" className="h-full w-full object-cover" /> : <Icon name="store" size={Math.round(size * 0.55)} />}
      </span>
    );
  }
  if (k === "admin") return <span className="flex shrink-0 items-center justify-center rounded-full bg-navy text-white" style={box}><Icon name="shield" size={Math.round(size * 0.55)} /></span>;
  return <Icon name="User" size={iconSize} strokeWidth={2.2} />;
}
