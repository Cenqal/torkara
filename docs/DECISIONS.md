# Business decisions (owner-approved)

Binding for the backend. The UI only reflects these; the server enforces them.

## Approved (2027-01-02)

**Order intervention.** Admin only (`order.intervene`). Support can investigate, communicate and escalate, but cannot change order states. Finance handles authorised financial actions. No Operations role. Every intervention records a reason and audit history.

**Dual approval.** Refunds above ₦100,000 and seller payouts above ₦250,000 need a second, different authorised staff member. Up to those amounts one authorised person decides. Both limits are configurable by authorised admins (`approvalLimits`). Staff cannot approve their own initiated action; the second approver must hold `money.decide`; every approval and rejection is recorded; admins cannot bypass the audit trail.

**Discounts.** Approval by an authorised Admin (`promotion.approve`), recording approver, product, requested discount, decision and timestamp. Absolute maximum 50%. Up to 30% needs no approval. Above 30% and up to 50% needs Admin approval. Above 50% is prohibited. Any authorised Admin holding `promotion.approve` may approve (not a named individual). Sellers fund their own discounts; Tòrkárà-funded promotions are separate and need an approved campaign budget. Discounts are recorded against the original price.

**Commission.** 5% for merchants, distributors and individual sellers; 0% for the official store. Calculated on the discounted selling price, excluding delivery. Reversed proportionately on refunds. Changes apply to future eligible orders only.

**VAT.** Configurable by jurisdiction; never one hard-coded rate. Recorded separately from price and commission. Nigerian treatment is pending confirmation by a tax professional before implementation.

**Low stock.** Platform default 5 units; a seller may set a level per product. Low stock when available units are at or below the level and above 0. Out of stock (0 units) is a separate status. Without an override the platform default applies.

**Listing slots (individual).** Fixed limit of 4. Pending, approved and live listings use a slot.

**Staff roles.** Four roles only: Admin, Support, Finance, Moderator. Permissions: `order.note` and `order.escalate` Support (internal notes and escalation only; Support cannot change order states or money); `promotion.approve` Admin only; `dealer.decide` Admin only; `report.escalate` Moderator; `money.decide` Finance; `report.resolve` Support only (a Moderator can view and investigate reports, moderate reviews and escalate reports to Support, but cannot close them; Support can return an escalated report to the moderators with a required explanation); `review.remove` Moderator (reason required, recorded, not for criticism of a seller); `delivery.manage` Support (cannot alter payment or settlement records); `campaign.manage` Admin (campaigns above approved budget need extra authorisation). Admin keeps overall authority.

**Dealers.** Two separate attributes. Verification status: Invited, Verified, Authorized. Price tier: Tier 1, 2, 3. Tòrkárà independently verifies and approves dealers and assigns price tiers in the admin Dealer applications screen (`dealer.decide`, Admin only); every approval, rejection and tier change records the administrator and a required reason. An invitation grants neither verification nor pricing. Verified distributors and Tòrkárà admins may invite; the inviter is recorded. Dealer status never grants distributor privileges and stays separate from the merchant, distributor and official-store badges.

**Authentication (2027-01-02).** Server-side sessions in HttpOnly cookies. Customers and sellers: 24 hours idle, 7 days absolute; staff: 2 hours idle, 8 hours absolute (owner's answer read as idle and absolute; confirm if you meant otherwise). Authenticator-app second factor required for all staff. The dashboard needs only a verified email and accepted terms; the wallet PIN, identity (NIN) and seller verification are asked when needed. Email verification is a 6-digit code. A seller may submit without verifying, but the application is reviewed only after the email is verified. Email provider: Resend. No phone or SMS verification is required. Full contract: `docs/AUTH_API.md`.

**Sponsored search (2027-01-02).** Merchants on a paid sponsored-search plan have their parts shown first when buyers search, in the header suggestions and on the search results page, always labelled "Sponsored". Up to 3 sponsored parts, one per advertiser (the admin "search max" rule). Ranking and eligibility are decided by the server only. Contract: `docs/SEARCH_API.md`.

**Earlier.** 5-day return and fitment window; conditions New and Tokunbo (Used) only; platform coupons only.

## Backend requirements (mandatory)
The audit trail and server-side authorization are mandatory backend requirements, specified in `docs/ADMIN_API.md` ("Mandatory backend requirements"). Every staff action, approval, rejection, tier change and discount decision must be recorded append-only with actor, time, reason and outcome; no role can bypass it. The UI never enforces security.

## Still open
1. VAT rules per jurisdiction (tax professional).
2. `dealer.decide` is Admin only for now; widen it (for example to Moderator for verification only) if you want.
3. Resend sender domain and addresses (and DNS records).
