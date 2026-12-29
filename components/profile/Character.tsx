import type { ReactNode } from "react";

export const BANNERS = [
  { n: "Brand blue", bg: "linear-gradient(120deg,#275EED,#1C46C4)", c: "#275EED" },
  { n: "Orange", bg: "linear-gradient(120deg,#F17730,#D85F1A)", c: "#F17730" },
  { n: "Navy", bg: "linear-gradient(120deg,#0B1B4D,#14307A)", c: "#0B1B4D" },
  { n: "Gold", bg: "linear-gradient(120deg,#E0A100,#B88300)", c: "#E0A100" },
  { n: "Sky", bg: "linear-gradient(120deg,#E6ECFD,#C9D4F5)", c: "#E6ECFD", lt: true },
  { n: "Peach", bg: "linear-gradient(120deg,#FDEBDD,#FBD5B8)", c: "#FDEBDD", lt: true },
] as const;

interface Char { n: string; skin: string; shirt: string; hair: string; hc: string; gl?: boolean }
export const CHARS: readonly Char[] = [
  { n: "Driver", skin: "#8D5524", shirt: "#275EED", hair: "cap", hc: "#0B1B4D" },
  { n: "Mechanic", skin: "#C68642", shirt: "#F17730", hair: "hardhat", hc: "#E0A100" },
  { n: "Rider", skin: "#5C3317", shirt: "#0B1B4D", hair: "helmet", hc: "#F17730" },
  { n: "Trader", skin: "#E0AC69", shirt: "#E0A100", hair: "afro", hc: "#2B1B0E" },
  { n: "Student", skin: "#8D5524", shirt: "#275EED", hair: "braids", hc: "#1B1209" },
  { n: "Boss", skin: "#C68642", shirt: "#0B1B4D", hair: "short", hc: "#1B1209", gl: true },
  { n: "Fixer", skin: "#5C3317", shirt: "#F17730", hair: "bandana", hc: "#275EED" },
  { n: "Explorer", skin: "#E0AC69", shirt: "#275EED", hair: "bun", hc: "#3A2410", gl: true },
];

const HAIR_BACK: Record<string, (c: string) => ReactNode> = {
  afro: (c) => <circle cx="32" cy="23" r="16" fill={c} />,
  braids: (c) => <><rect x="16.5" y="28" width="5" height="20" rx="2.5" fill={c} /><rect x="42.5" y="28" width="5" height="20" rx="2.5" fill={c} /></>,
  bun: (c) => <circle cx="32" cy="13" r="5.5" fill={c} />,
};
const HAIR_FRONT: Record<string, (c: string) => ReactNode> = {
  cap: (c) => <><path d="M19 29a13 13 0 0 1 26 0z" fill={c} /><rect x="17" y="28" width="30" height="4" rx="2" fill={c} /><rect x="38" y="28" width="15" height="4" rx="2" fill={c} /></>,
  hardhat: (c) => <><path d="M18 29a14 14 0 0 1 28 0z" fill={c} /><rect x="15" y="28" width="34" height="4" rx="2" fill={c} /><rect x="29" y="14" width="6" height="14" rx="3" fill={c} /></>,
  helmet: (c) => <><path d="M17 34a15 15 0 0 1 30 0v3H17z" fill={c} /><rect x="21" y="30" width="22" height="5" rx="2.5" fill="#fff" opacity=".85" /></>,
  short: (c) => <path d="M19 28a13 13 0 0 1 26 0c-6-4-20-4-26 0z" fill={c} />,
  braids: (c) => <path d="M19 29a13 13 0 0 1 26 0c-6-4-20-4-26 0z" fill={c} />,
  bun: (c) => <path d="M19 29a13 13 0 0 1 26 0c-6-4-20-4-26 0z" fill={c} />,
  bandana: (c) => <><path d="M19 28a13 13 0 0 1 26 0v3H19z" fill={c} /><circle cx="47" cy="30" r="3" fill={c} /></>,
};

const lum = (h: string) => {
  const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)));
  return 0.2126 * v[0]! + 0.7152 * v[1]! + 0.0722 * v[2]!;
};
const cr = (a: string, b: string) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
/** Shirt and hair swap to a safe alternative when they would blend into the chosen background. */
function palette(c: Char, bg: string) {
  const B = bg.toUpperCase(), sk = c.skin.toUpperCase();
  const pick = (orig: string, alts: string[], fits: (h: string) => boolean, ok0: (h: string) => boolean) => (ok0(orig.toUpperCase()) ? orig.toUpperCase() : alts.find(fits)) ?? orig.toUpperCase();
  const hc = pick(c.hc, ["#1B1209", "#0B1B4D", "#FFFFFF", "#F17730", "#E0A100", "#275EED"], (h) => cr(h, B) >= 2.2 && cr(h, sk) >= 2, (h) => cr(h, B) >= 2.2);
  const sh = pick(c.shirt, ["#FFFFFF", "#0B1B4D", "#F17730", "#275EED", "#E0A100"], (h) => cr(h, B) >= 2.2 && cr(h, sk) >= 1.4 && h !== hc, (h) => cr(h, B) >= 2.2 && h !== hc);
  return { hc, sh, edge: cr(sk, B) < 2.2 };
}

/** Round character avatar. `bg` is a banner index, or null for the original light background. */
export function Character({ index, bg = null }: { index: number; bg?: number | null }) {
  const c = CHARS[index % CHARS.length]!;
  const k = bg != null && bg >= 0 ? BANNERS[bg % BANNERS.length]! : null;
  const bgc = k ? k.c : "#E6ECFD";
  const p = k ? palette(c, bgc) : { hc: c.hc, sh: c.shirt, edge: false };
  const ed = p.edge ? { stroke: "#fff", strokeOpacity: 0.75, strokeWidth: 1 } : {};
  return (
    <svg viewBox="0 0 64 64" className="block h-full w-full" role="img" aria-label={`${c.n} character`}>
      <circle cx="32" cy="32" r="32" fill={bgc} />
      {HAIR_BACK[c.hair]?.(p.hc)}
      <rect x="28" y="41" width="8" height="8" fill={c.skin} {...ed} />
      <path d="M8 64c1-13 11-18 24-18s23 5 24 18z" fill={p.sh} {...(k ? { stroke: "#fff", strokeOpacity: 0.6, strokeWidth: 1 } : {})} />
      <circle cx="19.5" cy="32" r="2.6" fill={c.skin} {...ed} />
      <circle cx="44.5" cy="32" r="2.6" fill={c.skin} {...ed} />
      <circle cx="32" cy="31" r="12.5" fill={c.skin} {...ed} />
      <circle cx="27" cy="32" r="1.7" fill="#1B1209" />
      <circle cx="37" cy="32" r="1.7" fill="#1B1209" />
      <path d="M27.5 37.5q4.5 3.5 9 0" fill="none" stroke="#1B1209" strokeWidth="1.6" strokeLinecap="round" />
      {c.gl && <g fill="none" stroke="#0B1B4D" strokeWidth="1.4"><circle cx="27" cy="32" r="4" /><circle cx="37" cy="32" r="4" /><path d="M31 32h2" /></g>}
      {HAIR_FRONT[c.hair]?.(p.hc)}
    </svg>
  );
}

/** Profile banner: chosen colour with the Tòrkárà line mark. */
export function Banner({ index = 0, className = "h-24" }: { index?: number; className?: string }) {
  const c = BANNERS[index % BANNERS.length]!;
  const lt = "lt" in c && c.lt, dk = c.n === "Orange" || c.n === "Gold";
  const ac = dk ? "#0B1B4D" : "#F17730", f = lt ? "11,27,77" : "255,255,255";
  const S = (o: number) => `rgba(${f},${lt ? o * 0.8 : o})`;
  const mk = (x1: number, y1: number, x2: number, y2: number, o: number) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={S(o)} strokeWidth="26" strokeLinecap="round" />;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: c.bg }}>
      <svg className="absolute inset-0 h-full w-full translate-x-[36%] sm:translate-x-0" viewBox="0 0 1500 250" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        {mk(1010, 160, 1070, 70, 0.2)}{mk(1170, 70, 1230, 160, 0.15)}{mk(1330, 160, 1390, 70, 0.1)}
        <rect x="1424" y="146" width="28" height="28" rx="4" fill={ac} />
      </svg>
    </div>
  );
}

/** Merchant and distributor store banner: the same colours as the individual banner with the storefront-arches artwork. */
export function StoreBanner({ index = 0, className = "h-24" }: { index?: number; className?: string }) {
  const c = BANNERS[index % BANNERS.length]!;
  const lt = "lt" in c && c.lt, dk = c.n === "Orange" || c.n === "Gold";
  const ac = dk ? "#0B1B4D" : "#F17730", f = lt ? "11,27,77" : "255,255,255";
  const S = (o: number) => `rgba(${f},${lt ? o * 0.8 : o})`;
  const ar = (x: number, w: number, t: number, sw: number, fl: string) => <path d={`M${x} 250V${t + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${t + w / 2}V250`} fill={fl} stroke={S(sw)} strokeWidth="2.5" />;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: c.bg }}>
      <svg className="absolute inset-0 h-full w-full translate-x-[36%] sm:translate-x-0" viewBox="0 0 1500 250" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        {ar(1000, 112, 104, 0.22, S(0.05))}{ar(1136, 152, 52, 0.26, S(0.07))}{ar(1160, 104, 92, 0.14, "none")}{ar(1324, 112, 104, 0.22, S(0.05))}
        <rect x="984" y="244" width="468" height="6" fill={ac} />
      </svg>
    </div>
  );
}
