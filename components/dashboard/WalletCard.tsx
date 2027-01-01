"use client";
import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { formatMoney } from "@/lib/format";
import type { DashRole } from "./nav";

const KEY = "tk.hide-balance";

/**
 * Wallet card for every account type: the available balance with an eye to hide or show it, and the Deposit / Withdraw buttons.
 * The amount comes from the wallet service; it is 0 until it is connected. Whether it is hidden is remembered in this browser only.
 */
export function WalletCard({ role, available, size = "lg", actions }: { role: DashRole; available?: number; size?: "lg" | "sm"; actions: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => { try { setHidden(localStorage.getItem(KEY) === "1"); } catch { /* ignore */ } }, []);
  const toggle = () => setHidden((h) => { const n = !h; try { localStorage.setItem(KEY, n ? "1" : "0"); } catch { /* ignore */ } return n; });
  return (
    <div className={`phd relative flex flex-col justify-between gap-6 overflow-hidden rounded-[28px] p-5 text-white ${size === "lg" ? "sm:p-7" : "sm:p-6"} ${role === "distributor" ? "bg-navy" : "bg-brand"}`}>
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-sm" style={{ opacity: 0.9 }}>
          Tòrkárà Wallet
          <button type="button" onClick={toggle} aria-pressed={hidden} aria-label={hidden ? "Show balance" : "Hide balance"} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15">
            <Icon name={hidden ? "eye-off" : "eye"} size={18} />
          </button>
        </p>
        <p className={`mt-1 break-words font-display font-extrabold leading-tight ${size === "lg" ? "text-[2.25rem] sm:text-5xl" : "text-[2rem] sm:text-4xl"}`}>
          {hidden ? "₦ ••••••" : available === undefined ? "₦ —" : formatMoney(available)}
        </p>
      </div>
      {actions}
    </div>
  );
}
