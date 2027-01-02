import Link from "next/link";
import type { ReactNode } from "react";
import { dashHref } from "../nav";
import { STAFF_ROLES, STAFF_ROLE_INFO } from "@/lib/staff-roles";
import type { Defs, ActionDef } from "./def";
import { StatusChip, fmtDate, fmtDateTime, humanize, money } from "./kit";

/**
 * Column sets, detail fields and actions for every admin resource. This is configuration only: no records.
 * `actions[].key` is the action name in POST /admin/{resource}/{reference}/actions/{key} (docs/ADMIN_API.md).
 * Each action's `permission` mirrors lib/staff-roles.ts; the backend enforces the same matrix.
 */
const tabs = (...k: string[]) => [["all", "All"], ...k.map((x) => [x, humanize(x)] as const)] as const;
const S = ({ status }: { status: string }) => <StatusChip value={status} />;
const st = (r: { status: string }) => <S status={r.status} />;
const D = (iso?: string) => fmtDate(iso);
const yes = (b: boolean) => (b ? "Yes" : "No");
const kind = (k: string) => humanize(k);

const suspendRestore = <R extends { status: string }>(permission: ActionDef<R>["permission"], what: string, active: string, off: string): ActionDef<R>[] => [
  { key: "suspend", label: `Suspend ${what}`, tone: "danger", permission, when: (r) => r.status === active, title: `Suspend this ${what}?`, text: "The owner is told why. They cannot trade or sign in until it is restored.", reason: "required", confirmLabel: "Suspend" },
  { key: "restore", label: `Restore ${what}`, tone: "outline", permission, when: (r) => r.status === off, title: `Restore this ${what}?`, reason: "required", confirmLabel: "Restore" },
];
const SIDE = [["buyer", "The buyer"], ["seller", "The seller"], ["tokara", "Tòrkárà"]] as const;

export const RESOURCES: Defs = {
  users: {
    label: "Users", slug: "users", searchPlaceholder: "Search by name, email or phone", tabs: tabs("buyers", "sellers", "staff", "suspended", "closure_requested"),
    columns: [
      { label: "Account", sort: "username", cell: (r) => `@${r.username}` }, { label: "Name", sort: "name", cell: (r) => r.name },
      { label: "Type", cell: (r) => kind(r.accountType) }, { label: "Status", cell: st }, { label: "Joined", sort: "createdAt", cell: (r) => D(r.createdAt) },
    ],
    defaultSort: { sort: "createdAt", dir: "desc" }, empty: { icon: "users", title: "No accounts yet" },
    detail: (r) => [["Name", r.name], ["Username", `@${r.username}`], ["Email", r.email], ["Phone", r.phone ?? "—"], ["Account type", kind(r.accountType)], ["Last active", fmtDateTime(r.lastActiveAt)]],
    actions: [
      ...suspendRestore("user.restore", "account", "active", "suspended"),
      { key: "approve-closure", label: "Close account", tone: "danger", permission: "user.restore", when: (r) => r.status === "closure_requested", title: "Close this account?", text: "The person asked to close it. This cannot be undone.", reason: "required", confirmLabel: "Close account" },
      { key: "decline-closure", label: "Decline closure", tone: "outline", permission: "user.restore", when: (r) => r.status === "closure_requested", title: "Decline the closure request?", reason: "required" },
    ],
  },
  sellers: {
    label: "Merchants and distributors", slug: "sellers", searchPlaceholder: "Search stores", tabs: tabs("pending_verification", "verified", "suspended", "rejected"),
    columns: [
      { label: "Business", sort: "businessName", cell: (r) => r.businessName }, { label: "Type", cell: (r) => kind(r.kind) }, { label: "Owner", cell: (r) => r.ownerName },
      { label: "Country", cell: (r) => r.country }, { label: "Live listings", cell: (r) => r.liveListings }, { label: "Status", cell: st },
    ],
    defaultSort: { sort: "createdAt", dir: "desc" }, empty: { title: "No stores match." }, min: 720,
    detail: (r) => [["Business", r.businessName], ["Store username", `@${r.storeUsername}`], ["Type", kind(r.kind)], ["Owner", r.ownerName], ["Country", r.country], ["Verified", D(r.verifiedAt)], ["Live listings", r.liveListings]],
    actions: suspendRestore("seller.decide", "store", "verified", "suspended"),
  },
  applications: {
    label: "Verification applications", slug: "sellers", searchPlaceholder: "Search applications", tabs: tabs("submitted", "in_review", "more_info", "approved", "rejected"),
    columns: [
      { label: "Business", sort: "businessName", cell: (r) => r.businessName }, { label: "Type", cell: (r) => kind(r.kind) }, { label: "Owner", cell: (r) => r.ownerName },
      { label: "Country", cell: (r) => r.country }, { label: "Submitted", sort: "submittedAt", cell: (r) => D(r.submittedAt) }, { label: "Status", cell: st },
    ],
    defaultSort: { sort: "submittedAt", dir: "asc" }, empty: { icon: "shield", title: "No applications to review" }, min: 720,
    detail: (r) => [["Business", r.businessName], ["Type", kind(r.kind)], ["Registration", r.businessType === "company" ? "Registered company" : "Business name or sole trader"], ["Owner", r.ownerName], ["Country", r.country], ["Submitted", fmtDateTime(r.submittedAt)],
      ["Documents", r.documents.length === 0 ? "None" : <ul key="d" className="space-y-1">{r.documents.map((d) => <li key={d.label}>{d.viewUrl ? <a className="font-extrabold text-brand" href={d.viewUrl} target="_blank" rel="noopener noreferrer">{d.label}</a> : d.label} · {humanize(d.status)}</li>)}</ul>]],
    actions: [
      { key: "approve", label: "Approve", permission: "seller.decide", when: (r) => r.status === "submitted" || r.status === "in_review", title: "Approve this application?", text: "The store is verified and gets its blue or gold tick.", reason: "optional", confirmLabel: "Approve" },
      { key: "request-info", label: "Ask for more information", tone: "outline", permission: "seller.decide", when: (r) => r.status === "submitted" || r.status === "in_review", title: "Ask for more information", text: "Tell the applicant exactly what is missing.", reason: "required", confirmLabel: "Send request" },
      { key: "reject", label: "Reject", tone: "danger", permission: "seller.decide", when: (r) => r.status === "submitted" || r.status === "in_review", title: "Reject this application?", text: "The applicant is told why.", reason: "required", confirmLabel: "Reject" },
    ],
  },
  stores: {
    label: "Stores", slug: "sellers", searchPlaceholder: "Search storefronts", tabs: tabs("live", "hidden", "suspended"),
    columns: [{ label: "Store", sort: "storeName", cell: (r) => r.storeName }, { label: "Username", cell: (r) => `@${r.storeUsername}` }, { label: "Type", cell: (r) => kind(r.kind) }, { label: "Bio", cell: (r) => yes(r.hasBio) }, { label: "Banner", cell: (r) => yes(r.hasBanner) }, { label: "Status", cell: st }],
    empty: { icon: "store", title: "No stores yet" }, min: 720,
    detail: (r) => [["Store", r.storeName], ["Username", `@${r.storeUsername}`], ["Type", kind(r.kind)], ["Owner reference", r.ownerReference], ["Bio", yes(r.hasBio)], ["Photo", yes(r.hasPhoto)], ["Banner", yes(r.hasBanner)]],
    actions: [
      { key: "remove-bio", label: "Remove bio", tone: "outline", permission: "profile.moderate", when: (r) => r.hasBio, title: "Remove this bio?", text: "The rest of the store stays as it is. The owner is told why.", reason: "required" },
      { key: "remove-photo", label: "Remove photo", tone: "outline", permission: "profile.moderate", when: (r) => r.hasPhoto, title: "Remove this photo?", reason: "required" },
      { key: "remove-banner", label: "Remove banner", tone: "outline", permission: "profile.moderate", when: (r) => r.hasBanner, title: "Remove this banner?", reason: "required" },
      ...suspendRestore<import("@/lib/admin/types").StoreRecord>("seller.decide", "storefront", "live", "suspended"),
    ],
  },
  listings: {
    label: "Listings", slug: "listings", searchPlaceholder: "Search listings", tabs: tabs("pending_review", "live", "rejected", "removed"),
    filters: [{ key: "sellerType", label: "Seller type", options: [["all", "All sellers"], ["individual", "Individual"], ["merchant", "Merchant"], ["distributor", "Distributor"]] }],
    columns: [
      { label: "Listing", sort: "title", cell: (r) => r.title }, { label: "Seller", cell: (r) => `${r.sellerName} · ${kind(r.sellerKind)}` }, { label: "Category", cell: (r) => r.category },
      { label: "Price", sort: "price", cell: (r) => money(r.price) }, { label: "Stock", cell: (r) => r.stock }, { label: "Status", cell: st },
    ],
    defaultSort: { sort: "createdAt", dir: "desc" }, empty: { icon: "layers", title: "No listings yet" }, min: 760,
    detail: (r) => [["Title", r.title], ["Seller", r.sellerName], ["Seller type", kind(r.sellerKind)], ["Category", r.category], ["Condition", r.condition], ["Price", money(r.price)], ["Stock", r.stock]],
    actions: [
      { key: "approve", label: "Approve", permission: "listing.decide", when: (r) => r.status === "pending_review", title: "Approve this listing?", reason: "none" },
      { key: "reject", label: "Reject", tone: "danger", permission: "listing.decide", when: (r) => r.status === "pending_review", title: "Reject this listing?", text: "The reason is sent to the seller.", reason: "required" },
      { key: "remove", label: "Remove", tone: "danger", permission: "listing.decide", when: (r) => r.status === "live", title: "Remove this listing?", text: "It stops showing to buyers. The reason is sent to the seller.", reason: "required" },
      { key: "restore", label: "Restore", tone: "outline", permission: "listing.decide", when: (r) => r.status === "removed", title: "Restore this listing?", reason: "required" },
    ],
  },
  orders: {
    label: "Orders", slug: "orders", searchPlaceholder: "Search orders", tabs: tabs("open", "escalated", "returns", "completed", "cancelled"),
    columns: [
      { label: "Order", sort: "reference", cell: (r) => r.reference }, { label: "Item", cell: (r) => r.itemSummary }, { label: "Buyer", cell: (r) => r.buyerName }, { label: "Seller", cell: (r) => r.sellerName },
      { label: "Amount", sort: "amount", cell: (r) => money(r.amount) }, { label: "Status", cell: st }, { label: "Intervene", cell: (r) => <Link className="font-extrabold text-brand" href={dashHref("admin", `orders/view/orders/${encodeURIComponent(r.reference)}`)}>{r.interventionOpen ? "In progress" : "Open"}</Link> },
    ],
    defaultSort: { sort: "createdAt", dir: "desc" }, empty: { icon: "package", title: "No orders yet" }, min: 820,
    detail: (r) => [["Item", r.itemSummary], ["Buyer", r.buyerName], ["Seller", r.sellerName], ["Amount", money(r.amount)], ["Shield", humanize(r.shield)], ["Intervention open", yes(r.interventionOpen)], ["Escalated to an admin", yes(!!r.escalated)]],
    actions: [
      { key: "pause-shield", label: "Pause protected payment", tone: "outline", permission: "order.intervene", when: (r) => r.shield === "protected", title: "Pause the protected payment?", text: "The payment stays protected and is not released until you resume it.", reason: "required" },
      { key: "resume-shield", label: "Resume protected payment", tone: "outline", permission: "order.intervene", when: (r) => r.shield === "paused", title: "Resume the protected payment?", reason: "required" },
      { key: "cancel", label: "Cancel order", tone: "danger", permission: "order.intervene", when: (r) => r.status === "awaiting_shipment", title: "Cancel this order?", text: "The buyer is refunded by the backend according to the rules. Large amounts may need a second approval.", reason: "required", confirmLabel: "Cancel order" },
      { key: "refund", label: "Refund buyer", tone: "danger", permission: "money.decide", when: (r) => r.shield === "protected" || r.shield === "paused", title: "Refund the buyer?", text: "The amount and limits are checked by the backend. Large amounts may need a second approval.", reason: "required", confirmLabel: "Refund" },
      { key: "add-note", label: "Add a note", tone: "outline", permission: "order.note", title: "Add a note", text: "Visible to staff only. A note does not change the order.", reason: "required", confirmLabel: "Save note" },
      { key: "escalate", label: "Escalate to an admin", tone: "outline", permission: "order.escalate", when: (r) => !r.escalated, title: "Escalate this order to an admin?", text: "An admin reviews it and decides what to do. Escalating does not change the order or the payment.", reason: "required", confirmLabel: "Escalate" },
    ],
  },
  shipments: {
    label: "Shipments", slug: "delivery", searchPlaceholder: "Search shipments", tabs: tabs("awaiting_pickup", "in_transit", "delivered", "failed", "returned"),
    columns: [{ label: "Order", cell: (r) => r.orderReference }, { label: "Merchant", cell: (r) => r.merchantName }, { label: "Option", cell: (r) => r.option }, { label: "Charge", cell: (r) => money(r.charge) }, { label: "Waybill", cell: (r) => r.waybill ?? "—" }, { label: "Status", cell: st }],
    empty: { icon: "truck", title: "No shipments yet" }, min: 720,
    detail: (r) => [["Order", r.orderReference], ["Merchant", r.merchantName], ["Option", r.option], ["Charge", money(r.charge)], ["Waybill", r.waybill ?? "—"]],
  },
  measurements: {
    label: "Measurements", slug: "delivery", tabs: tabs("to_review", "accepted", "corrected"),
    columns: [{ label: "Product", cell: (r) => r.productTitle }, { label: "Seller", cell: (r) => r.sellerName }, { label: "Declared", cell: (r) => r.declared }, { label: "Measured", cell: (r) => r.measured ?? "—" }, { label: "Status", cell: st }],
    empty: { icon: "layers", title: "Nothing to review" }, min: 640,
    detail: (r) => [["Product", r.productTitle], ["Seller", r.sellerName], ["Declared", r.declared], ["Measured", r.measured ?? "—"]],
    actions: [
      { key: "accept", label: "Accept measurements", permission: "delivery.manage", when: (r) => r.status === "to_review", title: "Accept these measurements?", reason: "none" },
      { key: "correct", label: "Correct measurements", tone: "outline", permission: "delivery.manage", when: (r) => r.status === "to_review", title: "Correct the measurements", reason: "required", fields: [{ name: "measured", label: "Corrected size and weight", required: true, maxLength: 120 }] },
    ],
  },
  disputes: {
    label: "Disputes", slug: "disputes", searchPlaceholder: "Search disputes", tabs: tabs("open", "awaiting_evidence", "decided", "closed"),
    columns: [{ label: "Dispute", sort: "reference", cell: (r) => r.reference }, { label: "Order", cell: (r) => r.orderReference }, { label: "Buyer", cell: (r) => r.buyerName }, { label: "Seller", cell: (r) => r.sellerName }, { label: "Amount", cell: (r) => money(r.amount) }, { label: "Status", cell: st }],
    defaultSort: { sort: "createdAt", dir: "asc" }, empty: { icon: "scale", title: "No disputes yet" }, min: 760,
    detail: (r) => [["Order", r.orderReference], ["Buyer", r.buyerName], ["Seller", r.sellerName], ["Reason", r.reason], ["Amount", money(r.amount)], ["Decision", r.decision ? humanize(r.decision) : "—"]],
    actions: [
      { key: "request-evidence", label: "Ask for evidence", tone: "outline", permission: "dispute.decide", when: (r) => r.status === "open", title: "Ask for evidence", reason: "required", fields: [{ name: "from", label: "Ask", type: "select", required: true, options: [["buyer", "The buyer"], ["seller", "The seller"], ["both", "Both"]] }] },
      { key: "decide", label: "Decide the dispute", permission: "dispute.decide", when: (r) => r.status === "open" || r.status === "awaiting_evidence", title: "Decide this dispute", text: "Choose where the protected payment goes. Amounts and limits are checked by the backend; large amounts may need a second approval.", reason: "required", confirmLabel: "Record decision",
        fields: [{ name: "decision", label: "Decision", type: "select", required: true, options: [["release_to_seller", "Release to the seller"], ["refund_buyer", "Refund the buyer"], ["split", "Split the amount"]] }, { name: "splitToBuyer", label: "Amount to the buyer (split only)", type: "number", min: 0 }] },
    ],
  },
  returns: {
    label: "Returns", slug: "disputes", searchPlaceholder: "Search returns", tabs: tabs("requested", "approved", "in_transit", "received", "refunded", "rejected"),
    columns: [{ label: "Return", cell: (r) => r.reference }, { label: "Order", cell: (r) => r.orderReference }, { label: "Item", cell: (r) => r.itemSummary }, { label: "Reason", cell: (r) => r.reason }, { label: "Delivery paid by", cell: (r) => (r.returnDeliveryPaidBy ? humanize(r.returnDeliveryPaidBy) : "—") }, { label: "Status", cell: st }],
    empty: { icon: "package", title: "No return requests yet" }, min: 760,
    detail: (r) => [["Order", r.orderReference], ["Item", r.itemSummary], ["Reason", r.reason], ["Return delivery paid by", r.returnDeliveryPaidBy ? humanize(r.returnDeliveryPaidBy) : "—"]],
    actions: [
      { key: "approve", label: "Approve return", permission: "dispute.decide", when: (r) => r.status === "requested", title: "Approve this return?", reason: "required", fields: [{ name: "paidBy", label: "Who pays return delivery", type: "select", required: true, options: SIDE }] },
      { key: "reject", label: "Reject return", tone: "danger", permission: "dispute.decide", when: (r) => r.status === "requested", title: "Reject this return?", text: "The five-day return window rule applies; the reason is sent to the buyer.", reason: "required" },
    ],
  },
  transactions: {
    label: "Transactions", slug: "transactions", searchPlaceholder: "Search by order or reference", tabs: tabs("shield_in", "released", "refund"), exportable: true,
    columns: [{ label: "Order", cell: (r) => r.orderReference ?? "—" }, { label: "Movement", cell: (r) => humanize(r.movement) }, { label: "Party", cell: (r) => r.party }, { label: "Amount", sort: "amount", cell: (r) => money(r.amount) }, { label: "Date", sort: "createdAt", cell: (r) => D(r.createdAt) }, { label: "Status", cell: st }],
    defaultSort: { sort: "createdAt", dir: "desc" }, empty: { icon: "receipt", title: "No transactions yet" }, min: 720,
    detail: (r) => [["Order", r.orderReference ?? "—"], ["Movement", humanize(r.movement)], ["Party", r.party], ["Amount", money(r.amount)], ["Processor reference", r.processorReference ?? "—"]],
  },
  wallets: {
    label: "Wallets", slug: "transactions", searchPlaceholder: "Search wallets", tabs: tabs("active", "frozen"),
    columns: [{ label: "Owner", cell: (r) => r.ownerName }, { label: "Reference", cell: (r) => r.ownerReference }, { label: "Balance", sort: "balance", cell: (r) => money(r.balance) }, { label: "Status", cell: st }],
    empty: { icon: "wallet", title: "No wallets yet" }, min: 560,
    detail: (r) => [["Owner", r.ownerName], ["Owner reference", r.ownerReference], ["Balance", money(r.balance)]],
    actions: [
      { key: "freeze", label: "Freeze wallet", tone: "danger", permission: "money.decide", when: (r) => r.status === "active", title: "Freeze this wallet?", text: "No money can leave it until it is unfrozen.", reason: "required", confirmLabel: "Freeze" },
      { key: "unfreeze", label: "Unfreeze wallet", tone: "outline", permission: "money.decide", when: (r) => r.status === "frozen", title: "Unfreeze this wallet?", reason: "required" },
    ],
  },
  withdrawals: {
    label: "Withdrawals", slug: "transactions", searchPlaceholder: "Search withdrawals", tabs: tabs("requested", "awaiting_second_approval", "processing", "paid", "failed", "rejected"),
    columns: [{ label: "Withdrawal", cell: (r) => r.reference }, { label: "Owner", cell: (r) => r.ownerName }, { label: "Amount", sort: "amount", cell: (r) => money(r.amount) }, { label: "To", cell: (r) => r.destination }, { label: "Date", sort: "createdAt", cell: (r) => D(r.createdAt) }, { label: "Status", cell: st }],
    defaultSort: { sort: "createdAt", dir: "desc" }, empty: { icon: "wallet", title: "No withdrawals yet" }, min: 760,
    detail: (r) => [["Owner", r.ownerName], ["Amount", money(r.amount)], ["Destination", r.destination]],
    actions: [
      { key: "approve", label: "Approve withdrawal", permission: "money.decide", when: (r) => r.status === "requested" || r.status === "awaiting_second_approval", title: "Approve this withdrawal?", text: "The backend checks limits and whether a second approver is needed.", reason: "optional", confirmLabel: "Approve" },
      { key: "reject", label: "Reject withdrawal", tone: "danger", permission: "money.decide", when: (r) => r.status === "requested" || r.status === "awaiting_second_approval", title: "Reject this withdrawal?", reason: "required" },
    ],
  },
  reports: {
    label: "Reports and support", slug: "reports", searchPlaceholder: "Search reports", tabs: tabs("open", "in_progress", "escalated", "returned", "closed"),
    columns: [{ label: "Report", cell: (r) => r.reference }, { label: "About", cell: (r) => `${kind(r.kind)}: ${r.subject}` }, { label: "Reported by", cell: (r) => r.reporterName }, { label: "Assigned to", cell: (r) => r.assignee ?? "—" }, { label: "Status", cell: st }],
    defaultSort: { sort: "createdAt", dir: "asc" }, empty: { icon: "flag", title: "Nothing here." }, min: 720,
    detail: (r) => [["About", `${kind(r.kind)}: ${r.subject}`], ["Reported by", r.reporterName], ["Reason", r.reason], ["Assigned to", r.assignee ?? "—"]],
    actions: [
      { key: "escalate", label: "Escalate to Support", tone: "outline", permission: "report.escalate", when: (r) => r.status === "open" || r.status === "in_progress" || r.status === "returned", title: "Escalate this report to Support?", text: "Support decides and closes it. You cannot close a report.", reason: "required", confirmLabel: "Escalate" },
      { key: "assign-me", label: "Take this report", tone: "outline", permission: "report.resolve", when: (r) => r.status === "open" || r.status === "escalated", title: "Take this report?", reason: "none" },
      { key: "return", label: "Return to a moderator", tone: "outline", permission: "report.resolve", when: (r) => r.status === "escalated", title: "Return this report to a moderator?", text: "Explain what the moderator should look at or do next. The explanation is saved with the report.", reason: "required", confirmLabel: "Return report" },
      { key: "resolve", label: "Close report", permission: "report.resolve", when: (r) => r.status !== "closed", title: "Close this report", text: "Say what was done.", reason: "required", confirmLabel: "Close report" },
      { key: "reopen", label: "Reopen", tone: "outline", permission: "report.resolve", when: (r) => r.status === "closed", title: "Reopen this report?", reason: "required" },
    ],
  },
  reviews: {
    label: "Reviews", slug: "reports", searchPlaceholder: "Search reviews", tabs: tabs("reported", "visible", "removed"),
    columns: [{ label: "Product", cell: (r) => r.productTitle }, { label: "Buyer", cell: (r) => r.buyerName }, { label: "Seller", cell: (r) => r.sellerName }, { label: "Rating", sort: "rating", cell: (r) => `${r.rating} of 5` }, { label: "Review", cell: (r) => r.excerpt }, { label: "Status", cell: st }],
    empty: { icon: "star", title: "No reviews yet" }, min: 800,
    detail: (r) => [["Product", r.productTitle], ["Buyer", r.buyerName], ["Seller", r.sellerName], ["Rating", `${r.rating} of 5`], ["Review", r.excerpt]],
    actions: [
      { key: "remove", label: "Remove review", tone: "danger", permission: "review.remove", when: (r) => r.status !== "removed", title: "Remove this review?", text: "Sellers cannot remove reviews. Only reviews that break the rules should be removed.", reason: "required", confirmLabel: "Remove" },
      { key: "restore", label: "Restore review", tone: "outline", permission: "review.remove", when: (r) => r.status === "removed", title: "Restore this review?", reason: "required" },
    ],
  },
  feedback: {
    label: "Help article feedback", slug: "reports", columns: [{ label: "Article", sort: "article", cell: (r) => r.article }, { label: "Helpful", sort: "helpful", cell: (r) => r.helpful }, { label: "Not helpful", sort: "notHelpful", cell: (r) => r.notHelpful }],
    empty: { title: "No feedback yet" }, min: 480,
  },
  "ad-campaigns": {
    label: "Campaigns", slug: "advertising", searchPlaceholder: "Search campaigns", tabs: tabs("pending", "payment_due", "live", "scheduled", "completed", "closed"),
    columns: [{ label: "Advertiser", cell: (r) => r.advertiser }, { label: "Ad", cell: (r) => r.ad }, { label: "Where it shows", cell: (r) => r.placement }, { label: "Dates", cell: (r) => `${D(r.startsAt)} to ${D(r.endsAt)}` }, { label: "Status", cell: st }],
    empty: { title: "No campaigns here.", text: "Each running or waiting campaign can be stopped or removed from its page." }, min: 720,
    detail: (r) => [["Advertiser", r.advertiser], ["Ad", r.ad], ["Where it shows", r.placement], ["Dates", `${D(r.startsAt)} to ${D(r.endsAt)}`], ["Fee", money(r.fee)]],
    actions: [
      { key: "approve", label: "Approve", permission: "campaign.manage", when: (r) => r.status === "pending", title: "Approve this campaign?", reason: "none" },
      { key: "reject", label: "Reject", tone: "danger", permission: "campaign.manage", when: (r) => r.status === "pending", title: "Reject this campaign?", reason: "required" },
      { key: "stop", label: "Stop campaign", tone: "danger", permission: "campaign.manage", when: (r) => r.status === "live" || r.status === "scheduled", title: "Stop this campaign?", text: "The ad stops showing. Refunds follow the advertising rules in the backend.", reason: "required" },
      { key: "remove", label: "Remove", tone: "danger", permission: "campaign.manage", when: (r) => r.status !== "closed", title: "Remove this campaign?", reason: "required" },
    ],
  },
  "ad-performance": {
    label: "Campaign performance", slug: "advertising", searchPlaceholder: "Search campaigns", tabs: tabs("live", "completed"),
    columns: [{ label: "Campaign", cell: (r) => r.reference }, { label: "Advertiser", cell: (r) => r.advertiser }, { label: "Placement", cell: (r) => r.placement }, { label: "Status", cell: st }, { label: "Fee", cell: (r) => money(r.fee) }, { label: "Shown", sort: "shown", cell: (r) => r.shown }, { label: "Clicks", sort: "clicks", cell: (r) => r.clicks }, { label: "CTR", cell: (r) => (r.shown ? `${((r.clicks / r.shown) * 100).toFixed(1)}%` : "—") }, { label: "Offers", cell: (r) => r.offers }, { label: "Orders", cell: (r) => r.orders }],
    empty: { title: "No paid campaigns yet." }, min: 900,
  },
  "ad-products": {
    label: "Ad products", slug: "advertising", columns: [{ label: "Name", cell: (r) => r.name }, { label: "Type", cell: (r) => r.kind }, { label: "Price", cell: (r) => money(r.price) }, { label: "Days", cell: (r) => r.days }, { label: "Slots", cell: (r) => r.slots }, { label: "Where it shows", cell: (r) => r.placement }, { label: "Status", cell: st }],
    empty: { icon: "megaphone", title: "No ad products yet" }, min: 760,
    detail: (r) => [["Name", r.name], ["Type", r.kind], ["Price", money(r.price)], ["Days", r.days], ["Slots at a time", r.slots], ["Where it shows", r.placement]],
    actions: [
      { key: "retire", label: "Retire product", tone: "danger", permission: "campaign.manage", when: (r) => r.status === "active", title: "Retire this ad product?", text: "It can no longer be bought. Running campaigns are not affected.", reason: "required" },
      { key: "reactivate", label: "Reactivate", tone: "outline", permission: "campaign.manage", when: (r) => r.status === "retired", title: "Reactivate this ad product?", reason: "none" },
    ],
  },
  "ad-bundles": {
    label: "Bundles", slug: "advertising", columns: [{ label: "Name", cell: (r) => r.name }, { label: "Description", cell: (r) => r.description }, { label: "Price", cell: (r) => money(r.price) }, { label: "Days", cell: (r) => r.days }, { label: "Status", cell: st }],
    empty: { icon: "layers", title: "No bundles yet" }, min: 640,
    detail: (r) => [["Name", r.name], ["Description", r.description], ["Price", money(r.price)], ["Days", r.days]],
    actions: [
      { key: "retire", label: "Retire bundle", tone: "danger", permission: "campaign.manage", when: (r) => r.status === "active", title: "Retire this bundle?", reason: "required" },
      { key: "reactivate", label: "Reactivate", tone: "outline", permission: "campaign.manage", when: (r) => r.status === "retired", title: "Reactivate this bundle?", reason: "none" },
    ],
  },
  advertisers: {
    label: "Advertisers", slug: "advertising", searchPlaceholder: "Search stores", columns: [{ label: "Store", cell: (r) => r.storeName }, { label: "Type", cell: (r) => kind(r.kind) }, { label: "Advertising", cell: st }],
    empty: { title: "No merchants or distributors yet" }, min: 480,
    detail: (r) => [["Store", r.storeName], ["Type", kind(r.kind)]],
    actions: [
      { key: "block", label: "Block from advertising", tone: "danger", permission: "campaign.manage", when: (r) => r.status === "allowed", title: "Block this store from advertising?", text: "Its ads stop showing. Selling is not affected.", reason: "required" },
      { key: "unblock", label: "Allow advertising", tone: "outline", permission: "campaign.manage", when: (r) => r.status === "blocked", title: "Allow this store to advertise?", reason: "required" },
    ],
  },
  promotions: {
    label: "Promotions", slug: "promotions", searchPlaceholder: "Search promotions", tabs: tabs("draft", "scheduled", "active", "paused", "completed"),
    columns: [{ label: "Promotion", cell: (r) => r.name }, { label: "Owner", cell: (r) => r.owner }, { label: "Applies to", cell: (r) => r.appliesTo }, { label: "Value", cell: (r) => r.value }, { label: "Funding", cell: (r) => humanize(r.funding) }, { label: "Dates", cell: (r) => `${D(r.startsAt)} to ${D(r.endsAt)}` }, { label: "Status", cell: st }],
    empty: { title: "Nothing here yet." }, min: 860,
    detail: (r) => [["Name", r.name], ["Owner", r.owner], ["Applies to", r.appliesTo], ["Value", r.value], ["Funding", humanize(r.funding)], ["Dates", `${D(r.startsAt)} to ${D(r.endsAt)}`]],
    actions: [
      { key: "publish", label: "Publish", permission: "campaign.manage", when: (r) => r.status === "draft", title: "Publish this promotion?", reason: "none" },
      { key: "pause", label: "Pause", tone: "outline", permission: "campaign.manage", when: (r) => r.status === "active", title: "Pause this promotion?", reason: "required" },
      { key: "resume", label: "Resume", tone: "outline", permission: "campaign.manage", when: (r) => r.status === "paused", title: "Resume this promotion?", reason: "none" },
      { key: "end", label: "End now", tone: "danger", permission: "campaign.manage", when: (r) => r.status === "active" || r.status === "paused" || r.status === "scheduled", title: "End this promotion now?", reason: "required" },
    ],
  },
  "promotion-requests": {
    label: "Requests", slug: "promotions", tabs: tabs("waiting", "approved", "rejected"),
    columns: [{ label: "Seller", cell: (r) => r.sellerName }, { label: "Product", cell: (r) => r.productTitle }, { label: "Requested discount", cell: (r) => `${r.requestedPercent}%` }, { label: "Dates", cell: (r) => `${D(r.startsAt)} to ${D(r.endsAt)}` }, { label: "Status", cell: st }],
    empty: { title: "No requests to review." }, min: 640,
    detail: (r) => [["Seller", r.sellerName], ["Product", r.productTitle], ["Requested discount", `${r.requestedPercent}% off`], ["Dates", `${D(r.startsAt)} to ${D(r.endsAt)}`], ["Decision", r.status === "waiting" ? "Waiting" : humanize(r.status)], ["Decided by", r.decidedBy ?? "—"], ["Decided on", r.decidedAt ? fmtDateTime(r.decidedAt) : "—"], ["Reason", r.decisionReason ?? "—"]],
    actions: [
      { key: "approve", label: "Approve", permission: "promotion.approve", when: (r) => r.status === "waiting", title: "Approve this discount?", text: "Discounts above 30% and up to 50% need an admin's approval. The server records who approved it, the product, the discount and the time.", reason: "optional", confirmLabel: "Approve" },
      { key: "reject", label: "Reject", tone: "danger", permission: "promotion.approve", when: (r) => r.status === "waiting", title: "Reject this discount?", text: "The seller is told why.", reason: "required", confirmLabel: "Reject" },
    ],
  },
  dealers: {
    label: "Dealer applications", slug: "sellers", searchPlaceholder: "Search dealers", tabs: tabs("invited", "submitted", "verified", "authorized", "rejected", "suspended"),
    columns: [{ label: "Dealer", sort: "businessName", cell: (r) => r.businessName }, { label: "Invited by", cell: (r) => r.invitedByName }, { label: "Country", cell: (r) => r.country }, { label: "Price tier", cell: (r) => (r.priceTier ? `Tier ${r.priceTier}` : "Not assigned") }, { label: "Status", cell: st }],
    defaultSort: { sort: "createdAt", dir: "asc" }, empty: { icon: "users", title: "No dealer applications", text: "Dealers invited by distributors appear here." }, min: 720,
    detail: (r) => [["Business", r.businessName], ["Contact", r.contactName], ["Country", r.country], ["Invited by", `${r.invitedByName} (${r.invitedByReference})`], ["Status", humanize(r.status)], ["Price tier", r.priceTier ? `Tier ${r.priceTier}` : "Not assigned"], ["Submitted", r.submittedAt ? fmtDateTime(r.submittedAt) : "Not submitted yet"],
      ["Verification documents", r.documents.length === 0 ? "None submitted" : <ul key="d" className="space-y-1">{r.documents.map((d) => <li key={d.label}>{d.viewUrl ? <a className="font-extrabold text-brand" href={d.viewUrl} target="_blank" rel="noopener noreferrer">{d.label}</a> : d.label} · {humanize(d.status)}</li>)}</ul>],
      ["Last decision", r.decidedBy ? `${r.decidedBy}, ${r.decidedAt ? fmtDateTime(r.decidedAt) : ""}${r.decisionReason ? `: ${r.decisionReason}` : ""}` : "None yet"]],
    actions: [
      { key: "verify", label: "Approve as verified", permission: "dealer.decide", when: (r) => r.status === "submitted" || r.status === "in_review", title: "Approve this dealer as verified?", text: "Verification does not set a price tier. Assign the tier separately.", reason: "required", confirmLabel: "Approve" },
      { key: "reject", label: "Reject", tone: "danger", permission: "dealer.decide", when: (r) => r.status === "submitted" || r.status === "in_review", title: "Reject this application?", text: "The dealer and the distributor are told why.", reason: "required", confirmLabel: "Reject" },
      { key: "authorize", label: "Give Authorized status", tone: "outline", permission: "dealer.decide", when: (r) => r.status === "verified", title: "Give this dealer Authorized status?", text: "For a defined relationship or product authorization agreed with Tòrkárà.", reason: "required", confirmLabel: "Authorize" },
      { key: "set-tier", label: "Assign price tier", tone: "outline", permission: "dealer.decide", when: (r) => r.status === "verified" || r.status === "authorized", title: "Assign a price tier", text: "This sets the trade pricing the dealer sees.", reason: "required", fields: [{ name: "tier", label: "Price tier", type: "select", required: true, options: [["1", "Tier 1"], ["2", "Tier 2"], ["3", "Tier 3"]] }], confirmLabel: "Save tier" },
      { key: "suspend", label: "Suspend", tone: "danger", permission: "dealer.decide", when: (r) => r.status === "verified" || r.status === "authorized", title: "Suspend this dealer?", reason: "required" },
      { key: "restore", label: "Restore", tone: "outline", permission: "dealer.decide", when: (r) => r.status === "suspended", title: "Restore this dealer?", reason: "required" },
    ],
  },
  "flash-sales": {
    label: "Flash sales", slug: "promotions", searchPlaceholder: "Search flash sales", tabs: tabs("active", "ended", "removed"),
    columns: [{ label: "Product", cell: (r) => r.productTitle }, { label: "Seller", cell: (r) => r.sellerName }, { label: "Discount", cell: (r) => r.discount }, { label: "Funding", cell: (r) => humanize(r.funding) }, { label: "Ends", cell: (r) => D(r.endsAt) }, { label: "Status", cell: st }, { label: "Featured", cell: (r) => yes(r.featured) }],
    empty: { title: "No products in Flash Sales." }, min: 800,
    detail: (r) => [["Product", r.productTitle], ["Seller", r.sellerName], ["Discount", r.discount], ["Funding", humanize(r.funding)], ["Ends", fmtDateTime(r.endsAt)], ["Featured", yes(r.featured)]],
    actions: [
      { key: "feature", label: "Feature", tone: "outline", permission: "campaign.manage", when: (r) => r.status === "active" && !r.featured, title: "Feature this sale?", reason: "none" },
      { key: "unfeature", label: "Stop featuring", tone: "outline", permission: "campaign.manage", when: (r) => r.featured, title: "Stop featuring this sale?", reason: "none" },
      { key: "remove", label: "Remove from Flash Sales", tone: "danger", permission: "campaign.manage", when: (r) => r.status === "active", title: "Remove this product from Flash Sales?", reason: "required" },
    ],
  },
  coupons: {
    label: "Coupons", slug: "coupons", searchPlaceholder: "Search coupon codes", tabs: tabs("active", "expired", "disabled"),
    columns: [{ label: "Code", cell: (r) => r.code }, { label: "Discount", cell: (r) => (r.discountType === "percent" ? `${r.value}%` : money({ amount: r.value, currency: "NGN" })) }, { label: "Minimum", cell: (r) => (r.minimumOrder ? money(r.minimumOrder) : "—") }, { label: "Used", cell: (r) => (r.usageLimit ? `${r.used} of ${r.usageLimit}` : r.used) }, { label: "Expires", cell: (r) => D(r.expiresAt) }, { label: "Status", cell: st }],
    empty: { icon: "tag", title: "No coupon codes yet" }, min: 700,
    detail: (r) => [["Code", r.code], ["Discount", r.discountType === "percent" ? `${r.value}%` : money({ amount: r.value, currency: "NGN" })], ["Used", r.used], ["Expires", D(r.expiresAt)]],
    actions: [
      { key: "disable", label: "Disable code", tone: "danger", permission: "campaign.manage", when: (r) => r.status === "active", title: "Disable this coupon?", reason: "required" },
      { key: "enable", label: "Enable code", tone: "outline", permission: "campaign.manage", when: (r) => r.status === "disabled", title: "Enable this coupon?", reason: "none" },
    ],
  },
  influencers: {
    label: "Influencer campaigns", slug: "promotions", searchPlaceholder: "Search influencers", tabs: tabs("active", "target_reached", "ended", "paid"),
    columns: [{ label: "Influencer", cell: (r) => `${r.influencer} ${r.handle}` }, { label: "Code", cell: (r) => r.code }, { label: "Target", cell: (r) => r.target }, { label: "Unique buyers", cell: (r) => r.uniqueBuyers }, { label: "Orders", cell: (r) => r.orders }, { label: "Sales", cell: (r) => money(r.sales) }, { label: "Discount cost", cell: (r) => money(r.discountCost) }, { label: "Pay-out", cell: (r) => money(r.payout) }, { label: "Status", cell: st }],
    empty: { title: "No influencer campaigns yet" }, min: 960,
    detail: (r) => [["Influencer", `${r.influencer} ${r.handle}`], ["Code", r.code], ["Target", r.target], ["Unique buyers", r.uniqueBuyers], ["Sales", money(r.sales)], ["Pay-out", money(r.payout)]],
    actions: [
      { key: "end", label: "End campaign", tone: "danger", permission: "campaign.manage", when: (r) => r.status === "active", title: "End this campaign?", reason: "required" },
      { key: "mark-paid", label: "Mark pay-out as paid", permission: "money.decide", when: (r) => r.status === "target_reached" || r.status === "ended", title: "Record the pay-out?", text: "Only record it once the payment has gone through. The backend checks the amount.", reason: "required", confirmLabel: "Record pay-out" },
    ],
  },
  announcements: {
    label: "Announcements", slug: "announcements", columns: [{ label: "Title", cell: (r) => r.title }, { label: "Posted by", cell: (r) => r.postedBy }, { label: "Posted", sort: "createdAt", cell: (r) => D(r.createdAt) }, { label: "Status", cell: st }],
    defaultSort: { sort: "createdAt", dir: "desc" }, empty: { title: "No announcements posted yet." }, min: 560,
    detail: (r) => [["Title", r.title], ["Message", r.message], ["Posted by", r.postedBy]],
    actions: [{ key: "retract", label: "Retract", tone: "danger", permission: "announcement.post", when: (r) => r.status === "posted", title: "Retract this announcement?", text: "It is removed from every inbox.", reason: "required" }],
  },
  staff: {
    label: "Staff", slug: "staff", searchPlaceholder: "Search staff", tabs: tabs("active", "invited", "suspended", "removed"),
    columns: [{ label: "Name", sort: "name", cell: (r) => r.name }, { label: "Email", cell: (r) => r.email }, { label: "Role", cell: (r) => STAFF_ROLE_INFO[r.role].label }, { label: "Last sign-in", cell: (r) => fmtDateTime(r.lastSignInAt) }, { label: "Status", cell: st }],
    empty: { icon: "users", title: "No staff yet" }, min: 680,
    detail: (r) => [["Name", r.name], ["Email", r.email], ["Role", STAFF_ROLE_INFO[r.role].label], ["Last sign-in", fmtDateTime(r.lastSignInAt)]],
    actions: [
      { key: "change-role", label: "Change role", tone: "outline", permission: "staff.assign", when: (r) => r.status === "active", title: "Change this person's role", text: "Roles are fixed sets of permissions. The change takes effect on their next request.", reason: "required", fields: [{ name: "role", label: "New role", type: "select", required: true, options: STAFF_ROLES.map((x) => [x, STAFF_ROLE_INFO[x].label] as const) }] },
      ...suspendRestore<import("@/lib/admin/types").StaffRecord>("staff.assign", "staff account", "active", "suspended"),
      { key: "remove", label: "Remove from staff", tone: "danger", permission: "staff.assign", when: (r) => r.status !== "removed", title: "Remove this person from staff?", text: "Their access ends immediately.", reason: "required", confirmLabel: "Remove" },
    ],
  },
  audit: {
    label: "Audit log", slug: "audit-log", searchPlaceholder: "Search by staff member, action or reference", tabs: tabs("sellers", "listings", "orders", "disputes", "money", "staff", "settings", "content", "lookup"),
    columns: [{ label: "When", sort: "createdAt", cell: (r) => fmtDateTime(r.createdAt) }, { label: "Who", cell: (r) => `${r.actorName} · ${STAFF_ROLE_INFO[r.actorRole].label}` }, { label: "Action", cell: (r) => r.action }, { label: "Record", cell: (r) => r.targetReference ?? "—" }],
    defaultSort: { sort: "createdAt", dir: "desc" }, empty: { title: "No actions recorded yet." }, min: 640,
    detail: (r) => [["Who", `${r.actorName} · ${STAFF_ROLE_INFO[r.actorRole].label}`], ["Action", r.action], ["Record", r.targetReference ?? "—"], ["Reason", r.reason ?? "—"],
      ["Before", r.before ? <Pairs key="b" v={r.before} /> : "—"], ["After", r.after ? <Pairs key="a" v={r.after} /> : "—"]],
  },
};

function Pairs({ v }: { v: Record<string, string> }): ReactNode {
  return <ul>{Object.entries(v).map(([k, x]) => <li key={k}><span className="text-muted">{humanize(k)}:</span> {x}</li>)}</ul>;
}
