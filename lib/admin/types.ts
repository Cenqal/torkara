/**
 * Admin Dashboard data models and API contracts (PROPOSED).
 * Nothing here exists on a server yet. These are the shapes the frontend expects; the backend team implements
 * them (see docs/ADMIN_API.md). The frontend never creates or fakes a record.
 *
 * Conventions
 *  - Records are addressed by `reference` (a public Tòrkárà reference such as TKR-ORD-2026-000001), never by an internal database id.
 *  - Timestamps are ISO 8601 strings in UTC. Amounts are in the major unit of `currency` (naira for NGN), as `formatMoney` expects.
 *  - Statuses are lower_snake_case strings; the UI humanises them for display.
 */
import type { StaffRole } from "@/lib/staff-roles";

export type Iso = string;
export interface AdminMoney { amount: number; currency: string }
export interface AdminRecordBase { reference: string; createdAt: Iso; updatedAt?: Iso }

/* ---------- Resources ---------- */
export interface UserRecord extends AdminRecordBase {
  name: string; username: string; email: string; phone?: string;
  accountType: "individual" | "merchant" | "distributor" | "staff";
  status: "active" | "suspended" | "closure_requested" | "closed";
  lastActiveAt?: Iso;
}
export interface SellerRecord extends AdminRecordBase {
  businessName: string; storeUsername: string; kind: "merchant" | "distributor"; ownerName: string; country: string;
  status: "pending_verification" | "verified" | "suspended" | "rejected"; verifiedAt?: Iso; liveListings: number;
}
export interface DocumentRef { label: string; status: "submitted" | "accepted" | "rejected"; /** Short-lived signed link issued by the backend for staff with access. Identity documents are private. */ viewUrl?: string }
export interface ApplicationRecord extends AdminRecordBase {
  businessName: string; kind: "merchant" | "distributor"; ownerName: string; country: string; businessType: "company" | "sole";
  status: "submitted" | "in_review" | "more_info" | "approved" | "rejected"; submittedAt: Iso; documents: DocumentRef[];
}
export interface StoreRecord extends AdminRecordBase {
  storeName: string; storeUsername: string; kind: "individual" | "merchant" | "distributor" | "official"; ownerReference: string;
  status: "live" | "hidden" | "suspended"; hasBio: boolean; hasPhoto: boolean; hasBanner: boolean;
}
export interface ListingRecord extends AdminRecordBase {
  title: string; sellerName: string; sellerKind: "individual" | "merchant" | "distributor"; category: string; condition: "New" | "Tokunbo (Used)";
  price: AdminMoney; stock: number; status: "pending_review" | "live" | "rejected" | "removed" | "sold_out";
}
export interface OrderRecord extends AdminRecordBase {
  itemSummary: string; buyerName: string; sellerName: string; amount: AdminMoney;
  status: "awaiting_shipment" | "shipped" | "delivered" | "return_requested" | "completed" | "refunded" | "cancelled";
  shield: "protected" | "paused" | "released" | "refunded"; interventionOpen: boolean;
  /** Set when Support escalated the order to an admin (`escalate` action). */ escalated?: boolean;
}
export interface ShipmentRecord extends AdminRecordBase {
  orderReference: string; merchantName: string; option: string; charge: AdminMoney; waybill?: string;
  status: "awaiting_pickup" | "in_transit" | "delivered" | "failed" | "returned";
}
export interface MeasurementRecord extends AdminRecordBase {
  productTitle: string; sellerName: string; declared: string; measured?: string; status: "to_review" | "accepted" | "corrected";
}
export interface DisputeRecord extends AdminRecordBase {
  orderReference: string; buyerName: string; sellerName: string; reason: string; amount: AdminMoney;
  status: "open" | "awaiting_evidence" | "decided" | "closed"; decision?: "release_to_seller" | "refund_buyer" | "split";
}
export interface ReturnRecord extends AdminRecordBase {
  orderReference: string; itemSummary: string; reason: string; status: "requested" | "approved" | "in_transit" | "received" | "refunded" | "rejected";
  returnDeliveryPaidBy?: "buyer" | "seller" | "tokara";
}
export interface TransactionRecord extends AdminRecordBase {
  orderReference?: string; movement: "shield_in" | "released" | "refund" | "deposit" | "withdrawal"; party: string; amount: AdminMoney;
  /** Issued by the payment processor and stored by the backend. */ processorReference?: string; status: "successful" | "pending" | "failed";
}
export interface WalletRecord extends AdminRecordBase { ownerName: string; ownerReference: string; balance: AdminMoney; status: "active" | "frozen" }
export interface WithdrawalRecord extends AdminRecordBase {
  ownerName: string; amount: AdminMoney; /** Already masked by the backend, e.g. "GTBank ••••1234". */ destination: string;
  status: "requested" | "awaiting_second_approval" | "approved" | "processing" | "paid" | "failed" | "rejected";
}
export interface ReportRecord extends AdminRecordBase {
  kind: "listing" | "seller" | "profile" | "support"; subject: string; reporterName: string; reason: string;
  status: "open" | "in_progress" | "escalated" | "returned" | "closed"; assignee?: string;
  /** Set when a moderator escalated the report to Support. */ escalatedBy?: string;
}
export interface ReviewRecord extends AdminRecordBase {
  productTitle: string; buyerName: string; sellerName: string; rating: 1 | 2 | 3 | 4 | 5; excerpt: string; status: "visible" | "reported" | "removed";
}
export interface HelpFeedbackRecord extends AdminRecordBase { article: string; helpful: number; notHelpful: number }
export interface AdCampaignRecord extends AdminRecordBase {
  advertiser: string; ad: string; placement: string; startsAt: Iso; endsAt: Iso; fee: AdminMoney;
  status: "pending" | "payment_due" | "live" | "scheduled" | "completed" | "closed";
  shown: number; clicks: number; offers: number; orders: number;
}
export interface AdProductRecord extends AdminRecordBase { kind: string; name: string; price: AdminMoney; days: number; slots: number; placement: string; status: "active" | "retired" }
export interface AdBundleRecord extends AdminRecordBase { name: string; description: string; price: AdminMoney; days: number; status: "active" | "retired" }
export interface AdvertiserRecord extends AdminRecordBase { storeName: string; kind: "merchant" | "distributor"; status: "allowed" | "blocked" }
export interface PromotionRecord extends AdminRecordBase {
  name: string; owner: string; kind: "campaign" | "discount"; appliesTo: string; value: string; funding: "tokara" | "shared" | "seller";
  startsAt: Iso; endsAt: Iso; status: "draft" | "scheduled" | "active" | "paused" | "completed";
}
/** A seller discount above the approval-free limit (30%) and up to 50%. Above 50% is refused by the server and never becomes a request. */
export interface PromotionRequestRecord extends AdminRecordBase {
  sellerName: string; productTitle: string; /** Display text of the discount, for example "40% off". */ discount: string; requestedPercent: number; startsAt: Iso; endsAt: Iso;
  status: "waiting" | "approved" | "rejected";
  /** Filled by the server when an authorised Admin decides: who, when and why. */
  decidedBy?: string; decidedAt?: Iso; decisionReason?: string;
}
/** A dealer invited by a distributor (or by Tòrkárà). Verification and the price tier are separate, set only by Tòrkárà. */
export interface DealerApplicationRecord extends AdminRecordBase {
  businessName: string; contactName: string; country: string; invitedByName: string; invitedByReference: string;
  status: "invited" | "submitted" | "in_review" | "verified" | "authorized" | "rejected" | "suspended";
  /** Tier 1 to 3. Absent until an admin assigns one; an invitation or verification alone never sets it. */
  priceTier?: 1 | 2 | 3; submittedAt?: Iso; documents: DocumentRef[];
  /** Latest decision (approval, rejection, tier change): who, when and why. Full history is in `timeline` and the audit log. */
  decidedBy?: string; decidedAt?: Iso; decisionReason?: string;
}
export interface FlashSaleRecord extends AdminRecordBase { productTitle: string; sellerName: string; discount: string; funding: "tokara" | "shared" | "seller"; endsAt: Iso; featured: boolean; status: "active" | "ended" | "removed" }
export interface CouponRecord extends AdminRecordBase {
  code: string; discountType: "percent" | "fixed"; value: number; minimumOrder?: AdminMoney; used: number; usageLimit?: number; expiresAt?: Iso; status: "active" | "expired" | "disabled";
}
export interface InfluencerRecord extends AdminRecordBase {
  influencer: string; handle: string; code: string; target: number; uniqueBuyers: number; orders: number; sales: AdminMoney; discountCost: AdminMoney; payout: AdminMoney; endsAt: Iso;
  status: "active" | "target_reached" | "ended" | "paid";
}
export interface AnnouncementRecord extends AdminRecordBase { title: string; message: string; postedBy: string; status: "posted" | "retracted" }
export interface StaffRecord extends AdminRecordBase { name: string; email: string; role: StaffRole; status: "invited" | "active" | "suspended" | "removed"; lastSignInAt?: Iso }
export interface AuditRecord extends AdminRecordBase {
  actorName: string; actorRole: StaffRole; action: string; area: "sellers" | "listings" | "orders" | "disputes" | "money" | "staff" | "settings" | "content" | "lookup";
  targetReference?: string; reason?: string; before?: Record<string, string>; after?: Record<string, string>;
}

/** Every admin resource, keyed by the name used in routes, services and docs. */
export interface ResourceRecords {
  users: UserRecord; sellers: SellerRecord; applications: ApplicationRecord; stores: StoreRecord; listings: ListingRecord; orders: OrderRecord;
  shipments: ShipmentRecord; measurements: MeasurementRecord; disputes: DisputeRecord; returns: ReturnRecord; transactions: TransactionRecord;
  wallets: WalletRecord; withdrawals: WithdrawalRecord; reports: ReportRecord; reviews: ReviewRecord; feedback: HelpFeedbackRecord;
  "ad-campaigns": AdCampaignRecord; "ad-performance": AdCampaignRecord; "ad-products": AdProductRecord; "ad-bundles": AdBundleRecord; advertisers: AdvertiserRecord;
  promotions: PromotionRecord; "promotion-requests": PromotionRequestRecord; dealers: DealerApplicationRecord; "flash-sales": FlashSaleRecord; coupons: CouponRecord; influencers: InfluencerRecord;
  announcements: AnnouncementRecord; staff: StaffRecord; audit: AuditRecord;
}
export type ResourceKey = keyof ResourceRecords;

/* ---------- Lists ---------- */
export interface ListQuery {
  search?: string;
  /** Status tab key; "all" or undefined means every status. */
  tab?: string;
  /** Extra filters, e.g. { sellerType: "merchant" }. */
  filters?: Record<string, string>;
  sort?: string; dir?: "asc" | "desc";
  page: number; pageSize: number;
}
/** GET /admin/{resource}. `counts` has one number per tab key, from the same source as the Overview queues. */
export interface ListResponse<R> { items: R[]; total: number; page: number; pageSize: number; counts: Record<string, number> }

/* ---------- Details ---------- */
export interface TimelineEvent { at: Iso; actorName?: string; event: string; note?: string }
/** GET /admin/{resource}/{reference}. `allowedActions` is the server's list for THIS record in its current state; it is authoritative. */
export interface DetailResponse<R> { record: R; timeline: TimelineEvent[]; allowedActions: string[] }

/* ---------- Actions ---------- */
export type ActionFieldValue = string | number | boolean;
/** POST /admin/{resource}/{reference}/actions/{action}. Send an `Idempotency-Key` header. */
export interface ActionRequest { reason?: string; fields?: Record<string, ActionFieldValue> }
export interface ActionResponse {
  /** "done": applied. "awaiting_approval": recorded, but a second approver (or a limit) holds it. Never assumed by the UI. */
  outcome: "done" | "awaiting_approval";
  status: string; message?: string; auditReference: string;
}
/** POST /admin/{resource} (create) and PUT /admin/settings/... use the same envelope. */
export interface CreateResponse { reference: string; outcome: ActionResponse["outcome"]; message?: string; auditReference: string }

/* ---------- Summary (Overview, sidebar badges, stat tiles) ---------- */
/** GET /admin/summary. Every count here must come from the same query as the matching list's tab count. */
export interface AdminSummary {
  counts: { buyers: number; merchants: number; distributors: number; liveListings: number; openOrders: number; suspendedStores: number };
  shield: { protectedAmount: AdminMoney; releasedAmount: AdminMoney };
  /** Items waiting on staff, keyed by dashboard section slug ("sellers", "listings", "disputes", "advertising", "reports", ...). */
  queues: Record<string, number>;
  ordersByStatus: Record<OrderRecord["status"], number>;
  recentActivity: { at: Iso; text: string; href?: string }[];
  delivery: { shipments: number; awaitingPickup: number; inTransit: number; measurementsToReview: number };
  revenue: { commission: AdminMoney; ads: AdminMoney; total: AdminMoney; awaitingPayment: AdminMoney; adsByStatus: { status: string; ads: number; amount: AdminMoney }[]; series?: { date: string; commission: number; ads: number }[] };
  tax: { vatOnCommission: AdminMoney; vatOnAds: AdminMoney; productVatReleased: AdminMoney };
  promotions: {
    campaigns: number; activePromotions: number; discountsApplied: AdminMoney; tokaraFunded: AdminMoney; sellerFunded: AdminMoney; couponUses: number;
    byType: { type: string; live: number; orders: number; discount: AdminMoney; tokaraCost: AdminMoney }[];
    influencers: { influencer: string; uniqueBuyers: number; sales: AdminMoney }[];
  };
}

/* ---------- Settings ---------- */
/** GET/PUT /admin/settings. Values that are fixed in code today and should become settings are listed in docs/ADMIN_API.md. */
export interface AdminSettings {
  /** Percent of the discounted item price, per seller category. Changes apply to future eligible orders only. */
  commissionRates: { merchant: number; distributor: number; individual: number; officialStore: number };
  /** VAT rules by country (and jurisdiction where needed). Pending professional tax confirmation; never one hard-coded rate. */
  vatRates: Record<string, number>;
  /** Seller discounts: up to `maxWithoutApprovalPercent` need no approval; above it and up to `absoluteMaxPercent` need Admin approval; above `absoluteMaxPercent` is refused. `absoluteMaxPercent` is fixed at 50 and read-only. */
  discountRules: { maxWithoutApprovalPercent: number; readonly absoluteMaxPercent: number };
  /** Amounts in NGN above which a second, different authorised staff member must approve. */
  approvalLimits: { refund: number; payout: number };
  /** Platform default low-stock level (units). A seller may set their own per product. */
  lowStockDefault: number;
  adRules: { maxCampaignsPerAdvertiser: number; sponsoredPartsPerSearch: number; sponsoredItemsPerPage: number; bundleDiscounts: { two: number; three: number; fourOrMore: number } };
}

/* ---------- Lookup ---------- */
/** GET /admin/lookup?reference=. 404 only when nothing matches. */
export interface LookupResponse { reference: string; resource: ResourceKey }

/* ---------- Errors ---------- */
/** Error body for every non-2xx response: { error: { code, message, fields? } }. */
export interface ApiErrorBody { error: { code: string; message: string; fields?: Record<string, string> } }
