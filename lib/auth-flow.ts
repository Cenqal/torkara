import { LEGAL_UPDATED } from "@/lib/content/legal";

/**
 * Sign-in and sign-up flow, step "One last step".
 * After a successful sign-in or account creation, and before ANY dashboard opens, a person who has not accepted the
 * current Terms and Privacy Policy is sent to TERMS_GATE_PATH. They reach their dashboard only after accepting.
 * The gate is built; nothing calls it yet because there is no sign-in. When authentication exists:
 *   1. The server stores the acceptance (who, which documents, version, date and time) and returns it with the session.
 *   2. After sign-in or sign-up, redirect with `termsGateHref(destination)` whenever `needsTermsReview(user)` is true.
 *   3. The server must ALSO refuse dashboard data until the current terms are accepted. This redirect is convenience only.
 */
export const TERMS_GATE_PATH = "/terms-review";
export const CURRENT_TERMS_VERSION = LEGAL_UPDATED;

export interface TermsRecord { acceptedVersion?: string | null }
export const needsTermsReview = (user: TermsRecord | null | undefined) => !user || user.acceptedVersion !== CURRENT_TERMS_VERSION;

/** Only same-site dashboard paths are accepted as the destination (never an arbitrary URL). */
export const safeDashboardPath = (next: string | null | undefined, fallback = "/dashboard/buyer") =>
  next && /^\/dashboard\/(buyer|merchant|distributor|admin)(\/[A-Za-z0-9\-_/]*)?$/.test(next) ? next : fallback;

export const termsGateHref = (next?: string) => (next ? `${TERMS_GATE_PATH}?next=${encodeURIComponent(safeDashboardPath(next))}` : TERMS_GATE_PATH);
