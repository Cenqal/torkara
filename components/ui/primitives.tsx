import { Character } from "@/components/profile/Character";
import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "./Icon";
import type { SellerKind } from "@/lib/types";

/* ---------- Buttons ---------- */
type Tone = "spark" | "brand" | "outline";
const TONE: Record<Tone, string> = { spark: "bs", brand: "bb", outline: "bl" };

export function LinkButton({
  href,
  tone = "spark",
  small,
  className,
  children,
}: {
  href: string;
  tone?: Tone;
  small?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={cx("btn", TONE[tone], small && "sm", className)}>
      {children}
    </Link>
  );
}

/** A button for an action that needs the backend. It keeps its place in the design but does nothing yet. */
export function PendingButton({
  tone = "spark",
  small,
  className,
  children,
}: {
  tone?: Tone;
  small?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button type="button" disabled aria-disabled="true" className={cx("btn", TONE[tone], small && "sm", className)}>
      {children}
    </button>
  );
}

/* ---------- Surfaces ---------- */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("pn", className)}>{children}</div>;
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx("chip", className)}>{children}</span>;
}

export function IconBox({ name, className = "bg-tint text-brand" }: { name: string; className?: string }) {
  return (
    <span className={cx("mb-3 flex h-11 w-11 items-center justify-center rounded-2xl", className)}>
      <Icon name={name} size={22} />
    </span>
  );
}

/* ---------- Headings ---------- */
export function SectionHead({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <h2 className="font-display text-xl font-extrabold sm:text-2xl">{title}</h2>
      {right}
    </div>
  );
}

export function SeeMore({ href, label = "See more" }: { href: string; label?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand">
      {label}
      <Icon name="arrow-right" size={16} />
    </Link>
  );
}

export function PageHead({
  eyebrow,
  title,
  sub,
  icon,
  cta,
  side,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  icon?: string;
  cta?: ReactNode;
  side?: ReactNode;
}) {
  return (
    <section className="phd relative mb-6 flex min-h-[220px] items-center overflow-hidden rounded-[28px] bg-navy p-6 text-white md:mb-8 md:min-h-[268px] md:px-10 md:py-6">
      <div className="relative z-10 flex w-full flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 max-w-3xl">
          {eyebrow && (
            <span className="inline-block rounded-full bg-spark px-3 py-1 text-[11px] font-extrabold tracking-wide text-[#1A1208]">{eyebrow}</span>
          )}
          <h1 className={cx(eyebrow && "mt-4", "font-display text-3xl font-extrabold leading-tight md:text-4xl")}>{title}</h1>
          {sub && (
            <p className="mt-3 max-w-2xl text-base md:text-lg" style={{ color: "#C9D4F5" }}>
              {sub}
            </p>
          )}
          {cta && <div className="mt-5 flex flex-wrap gap-3">{cta}</div>}
        </div>
        {side ??
          (icon && (
            <span className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-full lg:flex" style={{ background: "#F17730", color: "#1A1208" }} aria-hidden="true">
              <Icon name={icon} size={44} />
            </span>
          ))}
      </div>
    </section>
  );
}

export function EmptyState({ icon, title, text, cta, as: Tag = "h1" }: { icon: string; title: string; text?: string; cta?: ReactNode; as?: "h1" | "h2" | "h3" }) {
  return (
    <div className="mx-auto max-w-md py-14 text-center">
      <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-tint text-brand">
        <Icon name={icon} size={34} />
      </div>
      <Tag className="font-display text-2xl font-extrabold md:text-3xl">{title}</Tag>
      {text && <p className="mx-auto mt-2 text-muted">{text}</p>}
      {cta && <div className="mt-6 flex flex-wrap justify-center gap-3">{cta}</div>}
    </div>
  );
}

/* ---------- Trust marks ---------- */
const TICK_FILL: Record<SellerKind, string> = { official: "#0B1B4D", distributor: "#E0A100", merchant: "#275EED", individual: "#275EED" };
const TICK_LABEL: Record<SellerKind, string> = {
  official: "Official Tòrkárà store",
  distributor: "Verified distributor",
  merchant: "Verified merchant",
  individual: "Verified merchant",
};

export function VerifiedTick({ kind, size = 16 }: { kind: SellerKind; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" role="img" aria-label={TICK_LABEL[kind]} className="inline-block shrink-0" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.78 4.78 4 4 0 0 1-6.74 0 4 4 0 0 1-4.78-4.78 4 4 0 0 1 0-6.74Z"
        fill={TICK_FILL[kind]}
      />
      <path d="m9 12 2 2 4-4" fill="none" stroke={kind === "distributor" ? "#1A1208" : "#fff"} strokeWidth={2.4} />
    </svg>
  );
}

export function Stars({ rating }: { rating: number }) {
  const n = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span className="text-[#E0A100]" role="img" aria-label={`${n} out of 5`}>
      {"★".repeat(n)}
      {"☆".repeat(5 - n)}
    </span>
  );
}

export function ShieldTag({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full bg-tint px-3 py-1 text-xs font-extrabold text-brand", className)}>
      <Icon name="shield" size={14} />
      Tòrkárà Shield
    </span>
  );
}

/* ---------- Image frame ---------- */
/** The product image frame. With no image it stays an empty, correctly sized frame ready for an uploaded photo. */
export function ImageFrame({ src, alt, square = false }: { src?: string; alt: string; square?: boolean }) {
  return (
    <div className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: square ? "1 / 1" : "4 / 3" }}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-contain" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-tint text-brand" aria-hidden="true">
          <Icon name="camera" size={28} />
        </div>
      )}
    </div>
  );
}

/**
 * Profile picture. Individual accounts are always circular and fall back to their chosen character;
 * merchant, distributor and official stores are always square-rounded and fall back to initials.
 */
export function Avatar({ name, kind, src, character, background, className }: { name: string; kind: SellerKind; src?: string; character?: number; background?: number | null; className?: string }) {
  const round = kind === "individual";
  const shape = round ? "rounded-full" : "rounded-[22%]";
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" className={cx("shrink-0 object-cover", shape, className)} />;
  }
  if (round) {
    return <span className={cx("inline-block shrink-0 overflow-hidden", shape, className)} aria-hidden="true"><Character index={character ?? 0} bg={background ?? null} /></span>;
  }
  const text = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <span className={cx("flex shrink-0 items-center justify-center font-display font-extrabold", shape, kind === "distributor" ? "bg-gold text-[#1A1208]" : "bg-navy text-white", className)} aria-hidden="true">
      {text}
    </span>
  );
}

/** Kept for existing imports; use Avatar. */
export const Initials = ({ name, kind, className }: { name: string; kind: SellerKind; className?: string }) => <Avatar name={name} kind={kind} className={className} />;
