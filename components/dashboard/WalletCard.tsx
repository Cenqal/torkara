import { formatMoney } from "@/lib/format";
import type { DashRole } from "./nav";

/**
 * Wallet card for every account type, kept minimal: Available is the big figure, Pending is a smaller line under it.
 * Amounts come from the wallet service; they are 0 until it is connected.
 */
export function WalletCard({ role, available = 0, pending = 0, size = "lg", actions }: { role: DashRole; available?: number; pending?: number; size?: "lg" | "sm"; actions: React.ReactNode }) {
  return (
    <div className={`flex flex-col justify-between gap-6 rounded-[28px] p-5 text-white ${size === "lg" ? "sm:p-7" : "sm:p-6"} ${role === "distributor" ? "bg-navy" : "bg-brand"}`}>
      <div className="min-w-0">
        <p className="text-sm font-bold" style={{ opacity: 0.85 }}>Tòrkárà Wallet</p>
        <p className="mt-3 text-sm" style={{ opacity: 0.9 }}>Available</p>
        <p className={`break-words font-display font-extrabold leading-tight ${size === "lg" ? "text-[2.25rem] sm:text-5xl" : "text-[2rem] sm:text-4xl"}`}>{formatMoney(available)}</p>
        <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-white/25 pt-3 text-sm">
          <span style={{ opacity: 0.9 }}>Pending</span>
          <b className="font-display text-base">{formatMoney(pending)}</b>
        </div>
      </div>
      {actions}
    </div>
  );
}
