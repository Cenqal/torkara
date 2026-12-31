import Link from "next/link";
import type { Seller } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";
import { Avatar, PendingButton, VerifiedTick } from "@/components/ui/primitives";

const KIND_LABEL = { official: "Official store", merchant: "Merchant", distributor: "Distributor", individual: "Individual seller" } as const;

export function SellerCard({ seller: s, productCount = 0 }: { seller: Seller; productCount?: number }) {
  return (
    <div className="pn !p-0 overflow-hidden">
      <Link href={`/store/${s.id}`} className="group flex items-center gap-4 rounded-2xl bg-panel p-4 text-ink transition hover:shadow-xl">
        <Avatar name={s.name} kind={s.kind} src={s.avatarUrl} className="h-14 w-14 text-lg" />
        <span className="min-w-0 flex-1">
          <b className="flex items-center gap-1.5 font-display text-base">
            <span className="truncate">{s.name}</span>
            {s.verified && <VerifiedTick kind={s.kind} />}
          </b>
          <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-muted">
            <span className="inline-flex items-center gap-1 font-bold text-ink">
              <Icon name="star" size={12} />
              {s.rating ?? "—"}
            </span>
            <span>{s.reviewCount ?? 0} reviews</span>
          </span>
          <span className="mt-0.5 block truncate text-xs text-muted">
            {KIND_LABEL[s.kind]} · {s.city ?? s.country ?? "—"} · {productCount} products
          </span>
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tint text-brand transition group-hover:bg-brand group-hover:text-white">
          <Icon name="arrow-right" size={16} />
        </span>
      </Link>
      <div className="flex gap-2 border-t border-line p-3">
        <Link className="btn bl sm flex-1" href={`/store/${s.id}`}>
          View store
        </Link>
        <PendingButton tone="brand" small className="flex-1">
          Follow
        </PendingButton>
      </div>
    </div>
  );
}

/** Ghost placeholder showing where a seller card will sit once sellers exist. */
export function GhostSellerCard() {
  return (
    <div className="pn !p-0 overflow-hidden" aria-hidden="true">
      <div className="flex items-center gap-4 p-4">
        <span className="h-14 w-14 shrink-0 rounded-[22%] bg-tint" />
        <span className="flex-1 space-y-2">
          <span className="block h-3.5 w-2/3 rounded-full bg-tint" />
          <span className="block h-2.5 w-1/2 rounded-full bg-tint" />
          <span className="block h-2.5 w-3/4 rounded-full bg-tint" />
        </span>
      </div>
      <div className="flex gap-2 border-t border-line p-3">
        <span className="h-9 flex-1 rounded-full bg-tint" />
        <span className="h-9 flex-1 rounded-full bg-tint" />
      </div>
    </div>
  );
}
