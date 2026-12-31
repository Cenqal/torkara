/**
 * Controller for the Tòrkárà full-screen loader (see components/layout/Loader.tsx).
 * Follows the original design's policy: the full-screen loader is used for the first load of the site and for real,
 * important operations (sign-in, sign-out, PIN check, order submission, payment check, application submission,
 * loading marketplace data). Ordinary page changes use only the thin top progress bar.
 *
 * It never reports success itself. `runWithLoader` shows the loader, waits for the real operation and hides it in a
 * `finally`, so it disappears on success and on failure; errors are re-thrown to the caller to show.
 */
export interface LoaderState { id: number; ms: number; steps: string[]; at: number; nav?: boolean }

let state: LoaderState | null = null;
let seq = 0;
let hideTimer: ReturnType<typeof setTimeout> | null = null;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

export const subscribeLoader = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export const getLoader = () => state;

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Duration of the original loader: 1.2 s, 0.3 s when the device asks for reduced motion. */
export const loaderMs = () => (reduced() ? 300 : 1200);

/** Messages for the operations the original design names, plus the transactional ones the product needs. */
export const LOADER_MESSAGES = {
  signIn: "Signing you in",
  signOut: "Signing you out",
  payment: "Confirming your payment",
  application: "Sending your application",
  account: "Setting up your account",
  pin: "Verifying your PIN",
  order: "Confirming your order",
  products: "Loading products",
} as const;

export function showLoader(steps: string[], ms = loaderMs(), nav = false) {
  if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
  state = { id: ++seq, ms, steps, at: Date.now(), nav };
  emit();
}
export function hideLoader() { if (state) { state = null; emit(); } }

/** First load: "Checking your terms", then the page message. Shown on every full page load, then hides itself. */
export function firstLoad(pageMessage: string) {
  const ms = loaderMs();
  showLoader(["Checking your terms", pageMessage], ms);
  hideTimer = setTimeout(() => { hideTimer = null; hideLoader(); }, ms);
}

/**
 * Show the loader for the time a real operation takes. `message` says what is happening (the original order is
 * "Checking your terms", then the action, then the place). Hidden on success and on failure.
 */
export async function runWithLoader<T>(message: string, operation: () => Promise<T>, where?: string): Promise<T> {
  showLoader(where ? [message, where] : [message]);
  try { return await operation(); } finally { hideLoader(); }
}

/**
 * Opening a product: the loader shows from the click until the product page has opened (TkLoader hides it when the
 * address changes). A safety timeout hides it if the page never opens, so it cannot get stuck.
 */
export function startNavigationLoader(message: string) {
  showLoader([message], loaderMs(), true);
  hideTimer = setTimeout(() => { hideTimer = null; hideLoader(); }, 10000);
}

/** The page message the original shows for a path, e.g. "Loading checkout". */
export function pageMessage(path: string): string {
  const p = path.split("/").filter(Boolean), a = p[0] ?? "";
  if (a === "") return "Loading the home page";
  if (a === "signin") return "Loading sign in";
  if (a === "signup") return "Loading sign up";
  if (a === "terms-review") return "Loading your terms review";
  if (a === "seller") return p[1] === "signin" ? "Loading Seller Center sign in" : p[1] === "signup" ? "Loading seller sign-up" : p[1] === "requirements" ? "Loading seller requirements" : "Loading Seller Center";
  if (a === "reset") return "Loading password reset";
  if (a === "search") return "Loading All Parts";
  if (a === "categories") return "Loading all categories";
  if (a === "cat") return "Loading this category";
  if (a === "p") return "Loading this item";
  if (a === "store") return "Loading this store";
  if (a === "people") return "Loading this profile";
  if (a === "sellers") return "Loading verified sellers";
  if (a === "about") return "Loading About Tòrkárà";
  if (a === "contact") return "Loading contact options";
  if (a === "legal") return "Loading legal information";
  if (a === "promo") return "Loading this campaign";
  if (a === "cart") return "Loading your cart";
  if (a === "checkout") return "Loading checkout";
  if (a === "flash") return "Loading flash sales";
  if (a === "offers") return "Loading offers";
  if (a === "compare") return "Loading seller comparison";
  if (a === "bulk") return "Loading bulk quotes";
  if (a === "help") return "Loading the Help Center";
  if (a === "fees") return "Loading fees";
  if (a === "advertise") return "Loading advertising";
  if (a === "following") return "Loading stores you follow";
  if (a === "staff") return "Loading staff sign in";
  if (a === "dashboard") return p[2] || p[1] && !["buyer", "merchant", "distributor", "admin"].includes(p[1]) ? "Loading your dashboard" : "Loading your account";
  return "Loading the marketplace";
}
