import { LUDATA, LUFILL, LUMAP } from "@/lib/content/icon-data";

interface IconProps {
  name: string;
  size?: number;
  className?: string;
  strokeWidth?: number;
  fill?: string;
  stroke?: string;
}

/** Lucide icon by the app's short key (for example "shield", "cart"). Renders nothing for unknown keys. */
export function Icon({ name, size = 20, className, strokeWidth, fill, stroke }: IconProps) {
  const lucide = LUMAP[name] ?? name;
  const nodes = LUDATA[lucide];
  if (!nodes) return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" />;
  const slug = lucide.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill ?? (LUFILL[name] ? "currentColor" : "none")}
      stroke={stroke ?? "currentColor"}
      strokeWidth={strokeWidth ?? (size >= 96 ? 1.25 : 2)}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`lucide lucide-${slug}${className ? " " + className : ""}`}
    >
      {nodes.map(([tag, attrs], i) => {
        const { key: _k, ...rest } = attrs as Record<string, string | number>;
        const Tag = tag as "path";
        return <Tag key={i} {...(rest as Record<string, string>)} />;
      })}
    </svg>
  );
}
