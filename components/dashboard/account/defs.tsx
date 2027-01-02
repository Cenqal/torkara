import type { ReactNode } from "react";
import type { AccountKey, AccountRecords } from "@/lib/account/types";
import type { ActionDef, ResourceDef } from "../admin/def";
import { StatusChip, fmtDate, fmtDateTime, humanize, money } from "../admin/kit";
import type { DashRole } from "../nav";

/**
 * Column sets, detail fields and actions for every account-dashboard resource. Configuration only: no records.
 * `actions[].key` is the name in POST /me/{resource}/{reference}/actions/{key} (docs/ACCOUNT_API.md). There is no `permission`:
 * the server checks that the record belongs to the signed-in account and that the action is allowed in its current state.
 */
export type Variant = "buying" | "selling" | undefined;
const tabs = (...k: string[]) => [["all", "All"], ...k.map((x) => [x, humanize(x)] as const)] as const;
const st = (r: { status: string }): ReactNode => <StatusChip value={r.status} />;
const D = (iso?: string) => fmtDate(iso);
const seller = (role: DashRole) => role !== "buyer";
const sectionOf = (key: AccountKey, role: DashRole): string => {
  const map: Partial<Record<AccountKey, string>> = {
    orders: "orders", offers: "offers", disputes: role === "buyer" ? "resolution" : "disputes", returns: "disputes", reviews: "reviews",
    products: role === "buyer" ? "my-listings" : role === "merchant" ? "inventory" : "catalogue", saved: "saved", vehicles: "garage", "wallet-activity": "wallet",
    conversations: "messages", notifications: "notifications", dealers: "dealers", "seller-promotions": "promotions", "seller-ads": "advertising",
  };
  return map[key] ?? "settings";
};

type Factory<K extends AccountKey> = (role: DashRole, variant?: Variant) => ResourceDef<AccountRecords[K]>;
type Defs = { [K in AccountKey]: Factory<K> };

const orderActions = (variant: Variant): readonly ActionDef<AccountRecords["orders"]>[] => variant === "selling" ? [
  { key: "mark-ready", label: "Mark ready for pickup", when: (r) => r.status === "awaiting_shipment", title: "Is this order packed and ready for GIG Logistics?", text: "The courier collects it from your pickup address.", reason: "none", confirmLabel: "Ready for pickup" },
  { key: "cancel", label: "Cancel order", tone: "danger", when: (r) => r.status === "awaiting_shipment", title: "Cancel this order?", text: "The buyer is refunded to their wallet. Tell them why.", reason: "required", confirmLabel: "Cancel order" },
  { key: "accept-return", label: "Accept the return", when: (r) => r.status === "return_requested", title: "Accept this return?", text: "The buyer returns the part and is refunded once you receive it, as the return rules say.", reason: "none" },
  { key: "reject-return", label: "Reject the return", tone: "danger", when: (r) => r.status === "return_requested", title: "Reject this return?", text: "Tòrkárà reviews a rejected return if the buyer disputes it.", reason: "required" },
] : [
  { key: "confirm-fitment", label: "Confirm it fits", when: (r) => r.status === "delivered", title: "Confirm the part fits and is as described?", text: "This releases the payment to the seller. You cannot undo it.", reason: "none", confirmLabel: "Confirm and release" },
  { key: "request-return", label: "Request a return", tone: "outline", when: (r) => r.status === "delivered", title: "Request a return", text: "Only possible within 5 days of delivery. There is no warranty on spare parts.", reason: "required", confirmLabel: "Request return" },
  { key: "cancel", label: "Cancel order", tone: "danger", when: (r) => r.status === "awaiting_shipment", title: "Cancel this order?", text: "You are refunded to your wallet.", reason: "required", confirmLabel: "Cancel order" },
];

export const ACCOUNT_DEFS: Defs = {
  orders: (role, variant) => {
    const sell = variant === "selling" || (variant === undefined && seller(role));
    return {
      label: role === "distributor" ? "Bulk order" : "Order", slug: "orders", searchPlaceholder: "Search orders",
      tabs: sell ? tabs("awaiting_shipment", "ready_for_pickup", "with_courier", "delivered", "return_requested", "completed") : tabs("awaiting_shipment", "with_courier", "delivered", "completed", "refunded", "cancelled"),
      columns: [
        { label: "Order", sort: "reference", cell: (r) => r.reference }, { label: "Item", cell: (r) => r.itemSummary }, { label: sell ? "Buyer" : "Seller", cell: (r) => r.counterpartyName },
        { label: "Amount", sort: "amount", cell: (r) => money(r.amount) }, ...(sell ? [{ label: "You receive", cell: (r: AccountRecords["orders"]) => money(r.youReceive) }] : []), { label: "Status", cell: st }, { label: "Placed", sort: "createdAt", cell: (r) => D(r.createdAt) },
      ],
      defaultSort: { sort: "createdAt", dir: "desc" }, empty: { icon: "package", title: "No orders yet" }, min: 780,
      detail: (r) => [[sell ? "Buyer" : "Seller", r.counterpartyName], ["Items", <ul key="l">{r.lines.map((l, i) => <li key={i}>{l.quantity} × {l.title} · {money(l.unitPrice)}</li>)}</ul>], ["Amount", money(r.amount)], ...(sell ? [["You receive", money(r.youReceive)] as const] : []),
        ["Payment", humanize(r.shield === "protected" ? "protected by Shield" : r.shield)], ["Waybill", r.waybill ?? "—"], ["Delivered", fmtDateTime(r.deliveredAt)], ["Return window ends", fmtDateTime(r.windowEndsAt)]],
      actions: orderActions(sell ? "selling" : "buying"),
    };
  },
  offers: (role) => {
    const received = seller(role);
    return {
      label: "Offer", slug: "offers", searchPlaceholder: "Search offers", tabs: tabs("open", "countered", "accepted", "declined", "expired"),
      columns: [{ label: received ? "Product" : "Part", cell: (r) => r.productTitle }, { label: received ? "From" : "Seller", cell: (r) => r.counterpartyName }, { label: "Listed", cell: (r) => money(r.listedPrice) }, { label: received ? "Offer" : "Your offer", cell: (r) => money(r.offerAmount) }, { label: "Status", cell: st }, { label: "Date", sort: "createdAt", cell: (r) => D(r.createdAt) }],
      defaultSort: { sort: "createdAt", dir: "desc" }, empty: { icon: "tag", title: "No offers here" }, min: 680,
      detail: (r) => [["Product", r.productTitle], [received ? "From" : "Seller", r.counterpartyName], ["Listed price", money(r.listedPrice)], ["Offer", money(r.offerAmount)], ["Counter offer", r.counterAmount ? money(r.counterAmount) : "—"]],
      actions: received ? [
        { key: "accept", label: "Accept offer", when: (r) => r.status === "open", title: "Accept this offer?", text: "The buyer can then pay the agreed price.", reason: "none" },
        { key: "counter", label: role === "distributor" ? "Send a quote" : "Counter offer", tone: "outline", when: (r) => r.status === "open", title: role === "distributor" ? "Send a quote" : "Counter this offer", reason: "none", fields: [{ name: "amount", label: "Your price (NGN)", type: "number", required: true, min: 1 }] },
        { key: "decline", label: "Decline", tone: "danger", when: (r) => r.status === "open", title: "Decline this offer?", reason: "optional" },
      ] : [
        { key: "accept-counter", label: "Accept counter offer", when: (r) => r.status === "countered", title: "Accept the counter offer?", reason: "none" },
        { key: "withdraw", label: "Withdraw offer", tone: "danger", when: (r) => r.status === "open" || r.status === "countered", title: "Withdraw this offer?", reason: "none" },
      ],
    };
  },
  disputes: (role) => ({
    label: "Dispute", slug: sectionOf("disputes", role), searchPlaceholder: "Search disputes", tabs: tabs("open", "awaiting_response", "under_review", "resolved", "closed"),
    columns: [{ label: "Dispute", sort: "reference", cell: (r) => r.reference }, { label: "Order", cell: (r) => r.orderReference }, { label: "Problem", cell: (r) => humanize(r.category) }, { label: seller(role) ? "Buyer" : "Seller", cell: (r) => r.counterpartyName }, { label: "Status", cell: st }, { label: "Respond by", cell: (r) => D(r.respondBy) }],
    defaultSort: { sort: "createdAt", dir: "desc" }, empty: { icon: "scale", title: role === "buyer" ? "No disputes here" : "No disputes" }, min: 720,
    detail: (r) => [["Order", r.orderReference], ["Problem", humanize(r.category)], [seller(role) ? "Buyer" : "Seller", r.counterpartyName], ["Amount in dispute", money(r.amount)], ["Respond by", fmtDateTime(r.respondBy)], ["Decision", r.decision ?? "—"]],
    actions: seller(role) ? [
      { key: "respond", label: "Send your response", when: (r) => r.status === "awaiting_response" || r.status === "open", title: "Send your response", text: "Explain your side. Tòrkárà reviews both statements. Do not share contact details.", reason: "required", confirmLabel: "Send response" },
      { key: "agree-refund", label: "Agree to a refund", tone: "outline", when: (r) => r.status === "awaiting_response" || r.status === "open", title: "Agree to refund the buyer?", reason: "none" },
    ] : [
      { key: "add-statement", label: "Add a statement", tone: "outline", when: (r) => r.status === "open" || r.status === "awaiting_response" || r.status === "under_review", title: "Add to your report", text: "Add anything new. Do not share contact details.", reason: "required", confirmLabel: "Add statement" },
      { key: "withdraw", label: "Withdraw dispute", tone: "danger", when: (r) => r.status === "open" || r.status === "awaiting_response" || r.status === "under_review", title: "Withdraw this dispute?", text: "Your payment is released as the order stood.", reason: "required" },
    ],
  }),
  returns: (role) => ({
    label: "Return", slug: sectionOf("returns", role), searchPlaceholder: "Search returns", tabs: tabs("requested", "approved", "in_transit", "received", "refunded", "rejected"),
    columns: [{ label: "Return", cell: (r) => r.reference }, { label: "Order", cell: (r) => r.orderReference }, { label: "Item", cell: (r) => r.itemSummary }, { label: "Reason", cell: (r) => r.reason }, { label: "Status", cell: st }],
    empty: { icon: "package", title: "No return requests" }, min: 680,
    detail: (r) => [["Order", r.orderReference], ["Item", r.itemSummary], ["Reason", r.reason], [seller(role) ? "Buyer" : "Seller", r.counterpartyName]],
    actions: seller(role) ? [
      { key: "approve", label: "Approve return", when: (r) => r.status === "requested", title: "Approve this return?", reason: "none" },
      { key: "reject", label: "Reject return", tone: "danger", when: (r) => r.status === "requested", title: "Reject this return?", reason: "required" },
      { key: "mark-received", label: "Mark as received", when: (r) => r.status === "in_transit", title: "Have you received the part?", text: "The buyer is refunded once you confirm.", reason: "none" },
    ] : [{ key: "cancel", label: "Cancel return", tone: "danger", when: (r) => r.status === "requested" || r.status === "approved", title: "Cancel this return?", reason: "none" }],
  }),
  reviews: (role) => ({
    label: "Review", slug: "reviews", searchPlaceholder: "Search reviews", tabs: role === "buyer" ? tabs("to_write", "written") : tabs("needs_reply", "replied", "low"),
    columns: [{ label: "Product", cell: (r) => r.productTitle }, { label: role === "buyer" ? "Seller" : "Buyer", cell: (r) => r.counterpartyName }, { label: "Rating", sort: "rating", cell: (r) => (r.rating ? `${r.rating} of 5` : "—") }, { label: "Review", cell: (r) => r.text ?? "—" }, { label: "Status", cell: st }],
    empty: { icon: "star", title: role === "buyer" ? "No reviews yet" : "No reviews yet" }, min: 720,
    detail: (r) => [["Product", r.productTitle], ["Order", r.orderReference], ["Rating", r.rating ? `${r.rating} of 5` : "—"], ["Review", r.text ?? "—"], ["Seller reply", r.reply ?? "—"]],
    actions: role === "buyer" ? [
      { key: "submit", label: "Write your review", when: (r) => r.kind === "to_write", title: "Write your review", reason: "none", confirmLabel: "Publish review", fields: [{ name: "rating", label: "Rating", type: "select", required: true, options: [["5", "5 stars"], ["4", "4 stars"], ["3", "3 stars"], ["2", "2 stars"], ["1", "1 star"]] }, { name: "text", label: "Your review", type: "textarea", rows: 4, required: true, maxLength: 1000 }] },
      { key: "edit", label: "Edit review", tone: "outline", when: (r) => r.kind === "written", title: "Edit your review", reason: "none", confirmLabel: "Save review", fields: [{ name: "rating", label: "Rating", type: "select", required: true, options: [["5", "5 stars"], ["4", "4 stars"], ["3", "3 stars"], ["2", "2 stars"], ["1", "1 star"]] }, { name: "text", label: "Your review", type: "textarea", rows: 4, required: true, maxLength: 1000 }] },
      { key: "delete", label: "Delete review", tone: "danger", when: (r) => r.kind === "written", title: "Delete your review?", text: "Only you can delete it. This cannot be undone.", reason: "none" },
    ] : [
      { key: "reply", label: "Reply", when: (r) => r.kind === "received", title: "Reply to this review", text: "Sellers can reply but cannot delete reviews. Keep it polite and free of contact details.", reason: "none", confirmLabel: "Post reply", fields: [{ name: "text", label: "Your reply", type: "textarea", rows: 3, required: true, maxLength: 600 }] },
    ],
  }),
  products: (role) => {
    const ind = role === "buyer";
    return {
      label: role === "distributor" ? "Catalogue product" : ind ? "Listing" : "Product", slug: sectionOf("products", role), searchPlaceholder: "Search your products",
      tabs: ind ? tabs("pending_review", "approved", "live", "sold", "rejected") : tabs("live", "draft", "pending_review", "paused", "out_of_stock", "rejected"),
      columns: [{ label: "Product", sort: "title", cell: (r) => r.title }, { label: "Price", sort: "price", cell: (r) => money(r.price) }, { label: "Stock", sort: "stock", cell: (r) => r.stock }, { label: "Method", cell: (r) => (r.sellingMode === "offer" ? "Make an offer" : "Fixed price") }, ...(ind ? [{ label: "Offers", cell: (r: AccountRecords["products"]) => r.offersCount }] : []), { label: "Status", cell: st }],
      defaultSort: { sort: "createdAt", dir: "desc" }, empty: { icon: ind ? "package" : "layers", title: ind ? "No listings here" : "No products yet" }, min: 680,
      detail: (r) => [["Title", r.title], ["Category", r.category], ["Condition", r.condition], ["Price", money(r.price)], ["Stock", r.stock], ["Selling method", r.sellingMode === "offer" ? "Make an offer" : "Fixed price"], ["Review note", r.rejectionReason ?? "—"]],
      actions: [
        { key: "submit", label: "Submit for review", when: (r) => r.status === "draft", title: "Submit this for review?", reason: "none" },
        { key: "pause", label: "Pause", tone: "outline", when: (r) => r.status === "live", title: "Pause this product?", text: "Buyers stop seeing it until you resume.", reason: "none" },
        { key: "resume", label: "Resume", when: (r) => r.status === "paused" || r.status === "approved", title: "Make this live?", reason: "none" },
        { key: "restock", label: "Update stock", tone: "outline", when: (r) => r.status === "live" || r.status === "out_of_stock" || r.status === "paused", title: "Update stock", reason: "none", fields: [{ name: "stock", label: "Units in stock", type: "number", required: true, min: 0 }] },
        { key: "mark-sold", label: "Mark as sold", tone: "outline", when: (r) => ind && r.status === "live", title: "Mark this part as sold?", text: "It stops taking offers and orders.", reason: "none" },
        { key: "delete", label: "Delete", tone: "danger", when: (r) => r.status === "draft" || r.status === "rejected" || r.status === "paused", title: "Delete this?", text: "This cannot be undone.", reason: "none" },
      ],
    };
  },
  saved: () => ({
    label: "Saved", slug: "saved", searchPlaceholder: "Search saved items", tabs: [["part", "Parts"], ["price_drop", "Price drops"], ["seller", "Sellers"]],
    columns: [{ label: "Item", cell: (r) => r.title }, { label: "Seller", cell: (r) => r.sellerName ?? "—" }, { label: "Price", cell: (r) => (r.price ? money(r.price) : "—") }, { label: "Available", cell: (r) => (r.available ? "Yes" : "No") }, { label: "Saved", cell: (r) => D(r.createdAt) }],
    empty: { icon: "heart", title: "Nothing saved yet", text: "Tap the heart on any part to keep it here." }, min: 560,
  }),
  vehicles: () => ({
    label: "Vehicle", slug: "garage", columns: [{ label: "Vehicle", cell: (r) => `${r.year} ${r.make} ${r.model}` }, { label: "Type", cell: (r) => r.vehicleType }, { label: "VIN or frame number", cell: (r) => r.vin ?? "—" }],
    empty: { icon: "car", title: "No vehicles saved", text: "Add a vehicle and Tòrkárà shows parts that fit it." }, min: 420,
    detail: (r) => [["Vehicle", `${r.year} ${r.make} ${r.model}`], ["Type", r.vehicleType], ["VIN or frame number", r.vin ?? "—"]],
    actions: [{ key: "remove", label: "Remove vehicle", tone: "danger", title: "Remove this vehicle?", reason: "none" }],
  }),
  "wallet-activity": () => ({
    label: "Wallet activity", slug: "wallet", tabs: tabs("deposit", "withdrawal", "purchase", "sale_released", "refund"),
    columns: [{ label: "Activity", cell: (r) => r.activity }, { label: "Status", cell: st }, { label: "Amount", sort: "amount", cell: (r) => money(r.amount) }, { label: "Date", sort: "createdAt", cell: (r) => D(r.createdAt) }],
    defaultSort: { sort: "createdAt", dir: "desc" }, empty: { icon: "receipt", title: "No activity yet" }, min: 480,
    detail: (r) => [["Activity", r.activity], ["Amount", money(r.amount)], ["Processor reference", r.processorReference ?? "—"]],
  }),
  "bank-accounts": () => ({
    label: "Withdrawal account", slug: "settings/payments", columns: [{ label: "Bank", cell: (r) => r.bankName }, { label: "Account", cell: (r) => r.accountMasked }, { label: "Holder", cell: (r) => r.holderName }],
    empty: { icon: "wallet", title: "No saved account yet" }, min: 420,
  }),
  addresses: () => ({
    label: "Address", slug: "settings/addresses", columns: [{ label: "Label", cell: (r) => r.label }, { label: "Type", cell: (r) => humanize(r.kind) }, { label: "Address", cell: (r) => `${r.line}, ${r.city}, ${r.state}` }, { label: "Default", cell: (r) => (r.isDefault ? "Yes" : "") }],
    empty: { icon: "map-pin", title: "No addresses yet" }, min: 520,
  }),
  conversations: () => ({
    label: "Conversations", slug: "messages", columns: [{ label: "With", cell: (r) => r.counterpartyName }, { label: "About", cell: (r) => r.subject }, { label: "Last message", cell: (r) => r.lastMessage }],
    empty: { title: "No conversations yet" },
  }),
  notifications: () => ({
    label: "Notifications", slug: "notifications", columns: [{ label: "Notification", cell: (r) => r.title }], empty: { title: "Nothing here yet." },
  }),
  dealers: () => ({
    label: "Dealer", slug: "dealers", searchPlaceholder: "Search dealers", tabs: tabs("invited", "verified", "authorized", "suspended"),
    columns: [{ label: "Dealer", cell: (r) => r.businessName }, { label: "Contact", cell: (r) => r.contactName }, { label: "Price tier", cell: (r) => (r.priceTier ? `Tier ${r.priceTier}` : "Not assigned") }, { label: "Trade discount", cell: (r) => (r.discountPercent !== undefined ? `${r.discountPercent}%` : "—") }, { label: "Status", cell: st }],
    empty: { icon: "users", title: "No dealers yet", text: "Invite businesses. Tòrkárà verifies each dealer and sets their price tier." }, min: 560,
    detail: (r) => [["Business", r.businessName], ["Contact", r.contactName], ["Price tier", r.priceTier ? `Tier ${r.priceTier}` : "Not assigned"], ["Trade discount", r.discountPercent !== undefined ? `${r.discountPercent}%` : "—"]],
    actions: [
      { key: "set-discount", label: "Set trade discount", tone: "outline", when: (r) => r.status === "verified" || r.status === "authorized", title: "Set the trade discount", reason: "none", fields: [{ name: "discountPercent", label: "Discount (%)", type: "number", required: true, min: 0, max: 90 }] },
      { key: "suspend", label: "Suspend dealer", tone: "danger", when: (r) => r.status === "verified" || r.status === "authorized", title: "Suspend this dealer?", reason: "required" },
      { key: "restore", label: "Restore dealer", tone: "outline", when: (r) => r.status === "suspended", title: "Restore this dealer?", reason: "none" },
      { key: "remove", label: "Remove dealer", tone: "danger", when: (r) => r.status !== "removed", title: "Remove this dealer?", reason: "required" },
    ],
  }),
  "seller-promotions": () => ({
    label: "Promotion", slug: "promotions", searchPlaceholder: "Search promotions", tabs: tabs("awaiting_approval", "scheduled", "active", "completed", "rejected"),
    columns: [{ label: "Promotion", cell: (r) => r.name }, { label: "Type", cell: (r) => humanize(r.kind) }, { label: "Applies to", cell: (r) => r.appliesTo }, { label: "Value", cell: (r) => r.value }, { label: "Dates", cell: (r) => `${D(r.startsAt)} to ${D(r.endsAt)}` }, { label: "Status", cell: st }],
    empty: { icon: "tag", title: "Nothing here yet" }, min: 820,
    detail: (r) => [["Name", r.name], ["Type", humanize(r.kind)], ["Applies to", r.appliesTo], ["Value", r.value], ["Dates", `${D(r.startsAt)} to ${D(r.endsAt)}`]],
    actions: [{ key: "end", label: "End now", tone: "danger", when: (r) => r.status === "active" || r.status === "scheduled" || r.status === "awaiting_approval", title: "End this promotion?", reason: "none" }],
  }),
  "seller-ads": () => ({
    label: "Campaign", slug: "advertising", searchPlaceholder: "Search campaigns", tabs: tabs("live", "scheduled", "pending", "payment_due", "completed", "closed"),
    columns: [{ label: "Campaign", cell: (r) => r.ad }, { label: "Placement", cell: (r) => r.placement }, { label: "Dates", cell: (r) => `${D(r.startsAt)} to ${D(r.endsAt)}` }, { label: "Fee", cell: (r) => money(r.fee) }, { label: "Status", cell: st }, { label: "Results", cell: (r) => `${r.shown} shown · ${r.clicks} clicks` }],
    empty: { icon: "megaphone", title: "No campaigns yet" }, min: 760,
    detail: (r) => [["Campaign", r.ad], ["Placement", r.placement], ["Dates", `${D(r.startsAt)} to ${D(r.endsAt)}`], ["Fee", money(r.fee)], ["Shown", r.shown], ["Clicks", r.clicks]],
    actions: [{ key: "cancel", label: "Cancel campaign", tone: "danger", when: (r) => r.status === "pending" || r.status === "payment_due" || r.status === "scheduled", title: "Cancel this campaign?", text: "Refunds follow the advertising rules.", reason: "required" }],
  }),
};
export const accountSection = sectionOf;
