/**
 * Individual, merchant and distributor dashboard data models and API contracts (PROPOSED).
 * Nothing here exists on a server yet (see docs/ACCOUNT_API.md). The frontend never creates or fakes a record.
 *
 * Account scope: every endpoint is under /me/... The server derives the account from the session cookie. The client NEVER sends
 * an account id, role, price, balance or payment status as an instruction; the server decides all of them.
 * Records use public `reference`s, ISO 8601 UTC timestamps and money in the major unit (see lib/admin/types.ts).
 */
import type { ActionRequest, ActionResponse, AdminMoney, CreateResponse, DetailResponse, Iso, ListQuery, ListResponse, TimelineEvent } from "@/lib/admin/types";
export type { ActionRequest, ActionResponse, CreateResponse, DetailResponse, Iso, ListQuery, ListResponse, TimelineEvent };
export type Money = AdminMoney;
export interface AccountRecordBase { reference: string; createdAt: Iso; updatedAt?: Iso }

export type OrderStatus = "awaiting_shipment" | "ready_for_pickup" | "with_courier" | "delivered" | "return_requested" | "completed" | "refunded" | "cancelled";
export interface OrderLine { title: string; quantity: number; unitPrice: Money }
export interface OrderRecord extends AccountRecordBase {
  /** "buying" or "selling" from the signed-in account's point of view. */
  side: "buying" | "selling"; itemSummary: string; lines: OrderLine[]; counterpartyName: string; amount: Money;
  /** What the seller receives after commission (selling side only). */ youReceive?: Money;
  status: OrderStatus; shield: "protected" | "paused" | "released" | "refunded";
  waybill?: string; deliveredAt?: Iso;
  /** End of the 5-day return and fitment window, set by the server once delivered. */ windowEndsAt?: Iso;
}
export interface OfferRecord extends AccountRecordBase {
  side: "made" | "received"; productTitle: string; counterpartyName: string; listedPrice: Money; offerAmount: Money; counterAmount?: Money;
  status: "open" | "countered" | "accepted" | "declined" | "withdrawn" | "expired";
}
export interface DisputeRecord extends AccountRecordBase {
  orderReference: string; category: "item_not_received" | "wrong_item" | "counterfeit" | "defective" | "not_as_described" | "fitment" | "other";
  counterpartyName: string; amount: Money; status: "open" | "awaiting_response" | "under_review" | "resolved" | "closed"; respondBy?: Iso; decision?: string;
}
export interface ReturnRecord extends AccountRecordBase {
  orderReference: string; itemSummary: string; reason: string; counterpartyName: string; status: "requested" | "approved" | "in_transit" | "received" | "refunded" | "rejected" | "cancelled";
}
export interface ReviewRecord extends AccountRecordBase {
  /** "written": by this account as a buyer. "received": about this account as a seller. "to_write": delivered order waiting for a review. */
  kind: "written" | "received" | "to_write"; orderReference: string; productTitle: string; counterpartyName: string; rating?: 1 | 2 | 3 | 4 | 5; text?: string; reply?: string;
  status: "waiting" | "published";
}
export interface ProductRecord extends AccountRecordBase {
  title: string; category: string; condition: "New" | "Tokunbo (Used)"; price: Money; stock: number; sellingMode: "fixed" | "offer";
  status: "draft" | "pending_review" | "approved" | "live" | "paused" | "sold" | "rejected" | "removed" | "out_of_stock"; offersCount: number;
  /** Catalogue (distributor) only. */ bulkTiers?: { minQuantity: number; unitPrice: Money }[];
  rejectionReason?: string;
  /** Seller's own low-stock level for this product; when absent the platform default applies. Low stock: stock <= level and stock > 0. Out of stock: stock === 0. */
  lowStockThreshold?: number;
}
export interface SavedRecord extends AccountRecordBase { kind: "part" | "price_drop" | "seller"; title: string; sellerName?: string; price?: Money; previousPrice?: Money; available: boolean }
export interface VehicleRecord extends AccountRecordBase { make: string; model: string; year: number; vehicleType: string; vin?: string }
export interface WalletActivityRecord extends AccountRecordBase {
  activity: string; kind: "deposit" | "withdrawal" | "purchase" | "sale_released" | "refund" | "transfer_in" | "transfer_out"; amount: Money;
  status: "successful" | "pending" | "failed"; /** Issued by the payment processor. */ processorReference?: string;
}
export interface BankAccountRecord extends AccountRecordBase { bankName: string; /** Masked by the server. */ accountMasked: string; holderName: string }
export interface AddressRecord extends AccountRecordBase { kind: "delivery" | "pickup"; label: string; line: string; city: string; state: string; isDefault: boolean }
export interface ConversationRecord extends AccountRecordBase { counterpartyName: string; subject: string; lastMessage: string; unread: boolean }
export interface MessageRecord { reference: string; at: Iso; mine: boolean; text: string }
export interface NotificationRecord extends AccountRecordBase { kind: "wallet" | "order" | "update"; title: string; text?: string; read: boolean; targetReference?: string }
export interface DealerRecord extends AccountRecordBase { businessName: string; contactName: string; /** Verification status: set by Tòrkárà, never by the invite. */ status: "invited" | "verified" | "authorized" | "suspended" | "removed"; /** Price tier 1 to 3: assigned by Tòrkárà; absent until assigned. */ priceTier?: 1 | 2 | 3; discountPercent?: number }
export interface SellerPromotionRecord extends AccountRecordBase {
  name: string; kind: "discount" | "store_wide" | "flash_sale"; appliesTo: string; value: string; startsAt: Iso; endsAt: Iso;
  status: "awaiting_approval" | "scheduled" | "active" | "completed" | "rejected" | "ended";
}
export interface SellerAdRecord extends AccountRecordBase {
  ad: string; placement: string; startsAt: Iso; endsAt: Iso; fee: Money; status: "pending" | "payment_due" | "live" | "scheduled" | "completed" | "closed"; shown: number; clicks: number;
}

export interface AccountRecords {
  orders: OrderRecord; offers: OfferRecord; disputes: DisputeRecord; returns: ReturnRecord; reviews: ReviewRecord; products: ProductRecord; saved: SavedRecord;
  vehicles: VehicleRecord; "wallet-activity": WalletActivityRecord; "bank-accounts": BankAccountRecord; addresses: AddressRecord; conversations: ConversationRecord;
  notifications: NotificationRecord; dealers: DealerRecord; "seller-promotions": SellerPromotionRecord; "seller-ads": SellerAdRecord;
}
export type AccountKey = keyof AccountRecords;

/** GET /me/summary: Overview, sidebar and page stat tiles. Counts must match the list tab counts. */
export interface AccountSummary {
  counts: { activeOrders: number; openOffers: number; savedParts: number; ordersToShip: number; returnRequests: number; unreadMessages: number; offersToAnswer: number; deliveredToConfirm: number };
  salesThisMonth: Money; rating?: number;
  ordersByStatus: Record<OrderStatus, number>;
  /** Last six calendar months, oldest first: spending (buyer) or sales (seller). */
  monthly: { month: string; amount: number }[];
  wallet: { balance: Money };
  recentOrders: { reference: string; itemSummary: string; amount: Money; status: OrderStatus; createdAt: Iso }[];
  /** Which onboarding steps are complete, by step key. */
  profile: Record<"name" | "deliveryAddress" | "pickupAddress" | "phone" | "identity" | "walletPin", boolean>;
  /** Tile groups for pages (orders fulfilment, disputes, offers, inventory, reviews, reports); keys documented in docs/ACCOUNT_API.md. */
  tiles: Record<string, number>;
  /** Listing slots (individual accounts only). */ listingSlots?: { used: number; max: number };
  /** Seller report figures for GET /me/reports?days=. */
}
/** GET /me/reports?days=7|30|90 (merchant, distributor). */
export interface SellerReport {
  orders: number; sales: Money; productVatCollected: Money; returns: number;
  vat: { productVatCollected: Money; vatOnCommission: Money; vatOnAds: Money };
  topProducts: { title: string; units: number; amount: Money }[]; searches: { term: string; count: number }[];
}
/** GET /me/wallet. */
export interface WalletInfo { balance: Money; walletId?: string; pinSet: boolean; bankAccounts: BankAccountRecord[]; maxBankAccounts: number }
/** POST /me/wallet/deposits { amount, method } → the processor session the browser is sent to. Success is only ever confirmed by the server after the processor webhook. */
export interface DepositIntent { reference: string; checkoutUrl: string }
export interface ReviewsSummary { average?: number; total: number; repliedPercent: number; returnRatePercent: number; byStars: Record<"1" | "2" | "3" | "4" | "5", number> }
/** POST /me/uploads (multipart) → { reference }. Used for photos and evidence; the server validates the real file type and size. */
export interface UploadResult { reference: string; name: string }
