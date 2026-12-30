import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { formatMoney } from "@/lib/format";
import type { OrderReceiptData, WalletEntry } from "@/lib/types";

const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
const TYPE: Record<WalletEntry["type"], { label: string; icon: string; sign: "+" | "-" }> = {
  deposit: { label: "Wallet deposit", icon: "wallet", sign: "+" },
  withdrawal: { label: "Withdrawal", icon: "wallet", sign: "-" },
  refund: { label: "Refund to wallet", icon: "wallet", sign: "+" },
  release: { label: "Order payment released", icon: "wallet", sign: "+" },
  payment: { label: "Wallet payment", icon: "wallet", sign: "-" },
};
const STATUS = { successful: "bg-[#E3F6EC] text-[#12805C]", pending: "bg-[#FFF7DC] text-[#8A6100]", failed: "bg-[#FDE8E6] text-[#B42318]" } as const;

function Row({ k, v, strong }: { k: string; v: React.ReactNode; strong?: boolean }) {
  return <div className="flex items-start justify-between gap-4 py-2 text-sm"><span className="text-muted">{k}</span><span className={`min-w-0 break-all text-right ${strong ? "font-extrabold" : "font-bold"}`}>{v}</span></div>;
}

function Frame({ badge, title, amount, children, foot }: { badge: React.ReactNode; title: string; amount: string; children: React.ReactNode; foot?: React.ReactNode }) {
  return (
    <article className="mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-line bg-panel shadow-sm">
      <header className="bg-tint px-6 pb-5 pt-6 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white"><Icon name="wallet" size={22} /></span>
        <p className="mt-3 text-sm font-bold text-muted">{title}</p>
        <p className="mt-1 font-display text-4xl font-extrabold">{amount}</p>
        <div className="mt-2">{badge}</div>
      </header>
      <div className="relative">
        <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-surface" aria-hidden="true" />
        <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-surface" aria-hidden="true" />
        <div className="mx-6 border-t-2 border-dashed border-line" />
      </div>
      <div className="px-6 pb-2 pt-3">{children}</div>
      <footer className="border-t border-line px-6 py-3 text-center text-xs text-muted">{foot ?? "Tòrkárà Wallet · Cenqal Limited"}</footer>
    </article>
  );
}

/** Receipt for money moving in or out of the wallet: deposit, withdrawal, refund, release. */
export function WalletReceipt({ e }: { e: WalletEntry }) {
  const t = TYPE[e.type];
  return (
    <Frame title={t.label} amount={`${t.sign} ${formatMoney(e.amount)}`} badge={<span className={`inline-flex rounded-full px-3 py-1 text-xs font-extrabold capitalize ${STATUS[e.status]}`}>{e.status}</span>}>
      {e.ref && <Row k="Transaction reference" v={<span className="font-mono">{e.ref}</span>} />}
      <Row k="Date and time" v={when(e.at)} />
      <Row k="Type" v={t.label} />
      {e.method && <Row k="Method" v={e.method} />}
      {e.note && <Row k="Details" v={e.note} />}
      {e.balanceAfter !== undefined && <Row k="Wallet balance after" v={formatMoney(e.balanceAfter)} />}
    </Frame>
  );
}

/** Receipt for something bought with the wallet, listing every product in the order. */
export function OrderReceipt({ o, href }: { o: OrderReceiptData; href?: string }) {
  const sub = o.items.reduce((n, i) => n + i.qty * i.unitPrice, 0);
  return (
    <Frame title={`Paid with ${o.paidWith}`} amount={formatMoney(o.total)} badge={<span className={`inline-flex rounded-full px-3 py-1 text-xs font-extrabold ${STATUS.successful}`}>Paid</span>}
      foot="Tòrkárà Shield protects this payment while the 5-day fitment window runs.">
      <Row k="Order number" v={<span className="font-mono">{o.ref}</span>} />
      <Row k="Date and time" v={when(o.at)} />
      <Row k="Seller" v={o.seller} />
      <div className="my-2 border-t border-dashed border-line" />
      <p className="py-1 text-xs font-extrabold uppercase tracking-wider text-muted">Items</p>
      {o.items.map((i, n) => (
        <div key={n} className="flex items-start justify-between gap-4 py-2 text-sm">
          <span className="min-w-0"><b className="block">{i.name}</b><span className="text-xs text-muted">{i.qty} × {formatMoney(i.unitPrice)}{i.partNumber ? ` · ${i.partNumber}` : ""}</span></span>
          <b className="shrink-0">{formatMoney(i.qty * i.unitPrice)}</b>
        </div>
      ))}
      <div className="my-2 border-t border-dashed border-line" />
      <Row k="Subtotal" v={formatMoney(sub)} />
      <Row k="Delivery (GIG Logistics)" v={formatMoney(o.delivery)} />
      <Row k="Total paid" v={formatMoney(o.total)} strong />
      {href && <Link href={href} className="btn bl sm mb-3 mt-2 w-full justify-center">View order</Link>}
    </Frame>
  );
}
