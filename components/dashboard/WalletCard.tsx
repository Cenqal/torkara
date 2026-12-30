import { Icon } from "@/components/ui/Icon";
import { formatMoney } from "@/lib/format";
import type { DashRole } from "./nav";

/**
 * The wallet card shown on the wallet page and the overview, for every account type.
 * Two plain figures: Available (money you can spend or withdraw now) and Pending (money on its way that cannot be used yet).
 * Amounts come from the wallet service; they are 0 until it is connected.
 */
export function WalletCard({ role, available = 0, pending = 0, size = "lg", actions }: { role: DashRole; available?: number; pending?: number; size?: "lg" | "sm"; actions: React.ReactNode }) {
  const buyer = role === "buyer";
  const hint = buyer
    ? "Refunds and deposits still being confirmed."
    : "Released after the buyer confirms fitment, or 5 days after delivery.";
  const big = size === "lg" ? "text-[2.25rem] sm:text-5xl" : "text-[2rem] sm:text-4xl";
  return (
    <div className={`flex flex-col justify-between gap-5 rounded-[28px] p-5 text-white ${size === "lg" ? "sm:p-7" : "sm:p-6"} ${role === "distributor" ? "bg-navy" : "bg-brand"}`}>
      <div className="flex items-center gap-2 text-sm font-bold" style={{ opacity: 0.95 }}>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15"><Icon name="wallet" size={16} /></span>
        Tòrkárà Wallet
      </div>
      <div className={`grid gap-3 ${size === "lg" ? "sm:grid-cols-[1.4fr_1fr]" : ""}`}>
        <div className="min-w-0">
          <p className="text-sm font-bold" style={{ opacity: 0.9 }}>Available balance</p>
          <p className={`mt-1 break-words font-display font-extrabold leading-tight ${big}`}>{formatMoney(available)}</p>
          <p className="mt-1 text-xs" style={{ opacity: 0.85 }}>Ready to spend or withdraw.</p>
        </div>
        <div className="min-w-0 rounded-2xl bg-white/15 p-3.5">
          <p className="text-sm font-bold" style={{ opacity: 0.9 }}>Pending</p>
          <p className="mt-0.5 break-words font-display text-xl font-extrabold leading-tight sm:text-2xl">+ {formatMoney(pending)}</p>
          <p className="mt-1 text-xs" style={{ opacity: 0.85 }}>{hint}</p>
        </div>
      </div>
      {actions}
    </div>
  );
}
