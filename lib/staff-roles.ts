/**
 * Predefined staff roles for the Master Dashboard. The matrix is fixed: there is no per-person permission editing.
 * FRONTEND ONLY: this tidies the interface for each role. It is NOT security. The backend must enforce the same
 * matrix on every request, from the role stored on the staff member's account (never from the browser).
 */
export type StaffRole = "admin" | "support" | "finance" | "moderator";

export const STAFF_ROLES: readonly StaffRole[] = ["admin", "support", "finance", "moderator"];

export const STAFF_ROLE_INFO: Record<StaffRole, { label: string; about: string }> = {
  admin: { label: "Full admin", about: "Everything, including platform settings, advertising, promotions, staff roles and the audit log." },
  support: { label: "Support agent", about: "Helps users and sellers, looks up references, posts announcements, closes reports, and adds notes to orders or escalates them to an admin. Sensitive details are masked." },
  finance: { label: "Finance", about: "Orders, disputes, taxes, revenue and transactions. Decides disputes and saves VAT rates." },
  moderator: { label: "Moderator", about: "Reviews sellers, documents and listings, investigates reports and escalates them to Support, and removes reviews that break the rules. Can suspend and restore accounts." },
};

/** Sidebar sections (by slug; "" is Overview) each role can open. */
const SECTIONS: Record<StaffRole, readonly string[] | "all"> = {
  admin: "all",
  support: ["", "lookup", "users", "orders", "delivery", "disputes", "reports", "announcements"],
  finance: ["", "lookup", "orders", "disputes", "taxes", "revenue", "transactions"],
  moderator: ["", "lookup", "users", "sellers", "listings", "reports"],
};

export type StaffAction = "seller.decide" | "listing.decide" | "user.restore" | "dispute.decide" | "vat.save" | "announcement.post" | "settings.edit" | "export.csv" | "profile.moderate" | "staff.assign"
  // Approved assignments (docs/DECISIONS.md): order.intervene, campaign.manage, promotion.approve and dealer.decide admin only; order.note and order.escalate Support (notes and escalation only, no order-state changes); report.escalate Moderator (report.resolve stays Support); money.decide Finance; report.resolve and delivery.manage Support; review.remove Moderator.
  | "order.intervene" | "money.decide" | "report.resolve" | "review.remove" | "delivery.manage" | "campaign.manage"
  // Approved 2027-01-02 (docs/DECISIONS.md):
  | "order.note" | "order.escalate" | "promotion.approve" | "dealer.decide" | "report.escalate";

const ACTIONS: Record<StaffRole, readonly StaffAction[] | "all"> = {
  admin: "all",
  support: ["announcement.post", "report.resolve", "delivery.manage", "order.note", "order.escalate"],
  finance: ["dispute.decide", "vat.save", "export.csv", "money.decide"],
  moderator: ["seller.decide", "listing.decide", "user.restore", "profile.moderate", "review.remove", "report.escalate"],
};

export const canOpenSection = (r: StaffRole, slug: string) => { const s = SECTIONS[r]; return s === "all" || s.includes(slug); };
export const canDo = (r: StaffRole, a: StaffAction) => { const s = ACTIONS[r]; return s === "all" || s.includes(a); };
/** Support sees masked contact and identity details. */
export const seesSensitive = (r: StaffRole) => r !== "support";
export const isStaffRole = (v: unknown): v is StaffRole => typeof v === "string" && (STAFF_ROLES as readonly string[]).includes(v);
