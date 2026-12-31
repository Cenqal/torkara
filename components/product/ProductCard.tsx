import Link from "next/link";
import type { Product } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";
import { ImageFrame } from "@/components/ui/primitives";
import { formatMoney } from "@/lib/format";

const MODE_TAG = {
  fixed: { label: "Buy now", icon: "zap", bg: "#275EED", fg: "#fff" },
  offer: { label: "Make offer", icon: "tag", bg: "#F17730", fg: "#fff" },
  bulk: { label: "Bulk only", icon: "layers", bg: "#E0A100", fg: "#1A1208" },
} as const;

export function ModeTag({ mode }: { mode: Product["mode"] }) {
  const m = MODE_TAG[mode];
  return (
    <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 py-1 pl-1 pr-2.5 text-[11px] font-extrabold text-ink shadow-[0_2px_8px_rgba(11,27,77,.16)] ring-1 ring-black/5">
      <span className="flex h-5 w-5 items-center justify-center rounded-full" style={{ background: m.bg, color: m.fg }}>
        <Icon name={m.icon} size={12} />
      </span>
      {m.label}
    </span>
  );
}

export function ProductCard({ product: p, sellerName }: { product: Product; sellerName?: string }) {
  const price =
    p.mode === "offer" ? (
      <>Asking {formatMoney(p.price)}</>
    ) : p.mode === "bulk" ? (
      <>
        From {formatMoney(p.price)} <span className="text-xs font-medium text-muted">/ unit</span>
      </>
    ) : (
      <>
        {formatMoney(p.price)}
        {p.wasPrice ? <s className="ml-1 text-sm font-medium text-muted">{formatMoney(p.wasPrice)}</s> : null}
      </>
    );
  return (
    <Link className="card" href={`/p/${p.id}`} data-tkload="Loading this item">
      <div className="relative border-b border-line">
        <ImageFrame src={p.imageUrls[0]} alt={p.name} />
        <ModeTag mode={p.mode} />
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="truncate text-[11px] text-muted sm:text-xs">{sellerName}</p>
        <b className="line-clamp-2 text-sm sm:text-base">{p.name}</b>
        <p className="my-1 line-clamp-3 text-[11px] leading-relaxed text-muted sm:text-xs">
          {p.partNumber && (<>Part no. {p.partNumber}<br /></>)}
          {p.fitment && (<>Fits {p.fitment}<br /></>)}
          {[p.brand, p.condition].filter(Boolean).join(" · ")}
        </p>
        <p className="mt-auto pt-2 font-display text-base font-extrabold sm:text-lg">{price}</p>
        {p.flashEndsAt && <p className="mt-1 text-xs font-bold text-[#8A3B00]">Flash sale · ends {new Date(p.flashEndsAt).toLocaleString("en-NG", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}</p>}
      </div>
    </Link>
  );
}

/** Same card, same size, with an empty image frame and no text. Shown where products will appear. */
export function GhostProductCard() {
  return (
    <div className="card pointer-events-none" aria-hidden="true">
      <div className="relative border-b border-line">
        <ImageFrame alt="" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <span className="h-2.5 w-1/3 rounded-full bg-tint" />
        <span className="h-3.5 w-4/5 rounded-full bg-tint" />
        <span className="h-2.5 w-3/5 rounded-full bg-tint" />
        <span className="mt-auto h-4 w-1/2 rounded-full bg-tint" />
      </div>
    </div>
  );
}
