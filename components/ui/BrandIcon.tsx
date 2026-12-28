import { BRAND } from "@/lib/content/icon-data";

export function BrandIcon({ name }: { name: string }) {
  const entry = BRAND[name];
  if (!entry) return null;
  const [size, path, viewBox = "0 0 24 24"] = entry;
  return (
    <svg width={size} height={size} viewBox={viewBox} fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}
