/**
 * Predefined staff roles for the Master Dashboard. The matrix is fixed: there is no per-person permission editing.
 * FRONTEND ONLY: this tidies the interface for each role. It is NOT security. The backend must enforce the same
 * matrix on every request, from the role stored on the staff member's account (never from the browser).
 */
export type StaffRole = "admin" | "support" | "finance" | "moderator";

export const STAFF_ROLES: readonly StaffRole[] = ["admin", "support", "finance", "moderator"];

export const STAFF_ROLE_INFO: Record<StaffRole, { label: string; about: string }> = {
  admin: { label: "Full admin", about: "Everything, including platform settings, advertising, promotions, staff roles and the audit log." },
  support: { label: "Support agent", about: "Helps users and sellers, looks up references, posts announcements. Sensitive details are masked." },
  finance: { label: "Finance", about: "Orders, disputes, taxes, revenue and transactions. Decides disputes and saves VAT rates." },
  moderator: { label: "Moderator", about: "Reviews sellers, documents and listings, and handles reports. Can suspend and restore accounts." },
};

/** Sidebar sections (by slug; "" is Overview) each role can open. */
const SECTIONS: Record<StaffRole, readonly string[] | "all"> = {
  admin: "all",
  support: ["", "lookup", "users", "orders", "delivery", "disputes", "reports", "announcements"],
  finance: ["", "lookup", "orders", "disputes", "taxes", "revenue", "transactions"],
  moderator: ["", "lookup", "users", "sellers", "listings", "reports"],
};

export type StaffAction = "seller.decide" | "listing.decide" | "user.restore" | "dispute.decide" | "vat.save" | "announcement.post" | "settings.edit" | "export.csv" | "profile.moderate" | "staff.assign"
  // "order.intervene" is approved as admin-only (docs/DECISIONS.md). The rest are proposals still awaiting the owner:
  | "order.intervene" | "money.decide" | "report.resolve" | "review.remove" | "delivery.manage" | "campaign.manage";

const ACTIONS: Record<StaffRole, readonly StaffAction[] | "all"> = {
  admin: "all",
  support: ["announcement.post", "report.resolve", "delivery.manage"],
  finance: ["dispute.decide", "vat.save", "export.csv", "money.decide"],
  moderator: ["seller.decide", "listing.decide", "user.restore", "profile.moderate", "report.resolve", "review.remove"],
};

export const canOpenSection = (r: StaffRole, slug: string) => { const s = SECTIONS[r]; return s === "all" || s.includes(slug); };
export const canDo = (r: StaffRole, a: StaffAction) => { const s = ACTIONS[r]; return s === "all" || s.includes(a); };
/** Support sees masked contact and identity details. */
export const seesSensitive = (r: StaffRole) => r !== "support";
export const isStaffRole = (v: unknown): v is StaffRole => typeof v === "string" && (STAFF_ROLES as readonly string[]).includes(v);
