import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

interface Announcement {
  icon: string;
  label: string;
  text: string;
  href?: string;
}

/** Platform messages describing live features. A staff-set announcement will be prepended once the backend provides one. */
const MESSAGES: Announcement[] = [
  { icon: "ShieldCheck", label: "Buy with Tòrkárà Shield", text: "Buy now at the listed price and pay securely through Tòrkárà Shield." },
  { icon: "Layers", label: "One marketplace", text: "Explore spare parts from merchants, distributors and individual sellers.", href: "/search" },
  { icon: "BadgeCheck", label: "Verified sellers", text: "Verified businesses show a verification tick beside their store name.", href: "/sellers" },
  { icon: "Tag", label: "Name your price", text: "Make an offer when a seller allows price negotiation.", href: "/offers" },
  { icon: "Car", label: "Fits your car", text: "Find parts that fit your car using vehicle compatibility.", href: "/search" },
  { icon: "Scale", label: "Compare before you buy", text: "Compare available spare parts and sellers before you buy.", href: "/compare" },
  { icon: "Lock", label: "Protected payments", text: "Payment is protected by Tòrkárà Shield until delivery is confirmed and the five-day period ends." },
  { icon: "UserPlus", label: "Follow stores", text: "Follow your favourite stores to keep up with their latest listings.", href: "/sellers" },
  { icon: "Zap", label: "Deals and promotions", text: "Discover promotional offers and deals across the marketplace.", href: "/flash" },
  { icon: "Package", label: "Track your orders", text: "Track your orders and stay updated on their progress." },
];

function Group({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="an-g" aria-hidden={hidden || undefined}>
      {MESSAGES.map((a) => {
        const inner = (
          <>
            <span className="an-i"><Icon name={a.icon} size={16} /></span>
            <span className="an-x"><b>{a.label}</b><span>{a.text}</span></span>
          </>
        );
        return <li key={a.label}>{a.href && !hidden ? <Link href={a.href}>{inner}</Link> : <span className="an-a">{inner}</span>}</li>;
      })}
    </ul>
  );
}

export function AnnouncementTicker() {
  return (
    <section className="an" role="region" aria-label="Marketplace announcements">
      <div className="an-l">
        <span className="an-m"><Icon name="Megaphone" size={16} /></span>
        <span className="an-lt">Good to know</span>
      </div>
      <div className="an-v">
        <div className="an-t"><Group /><Group hidden /></div>
      </div>
    </section>
  );
}
