# Business decisions (owner-approved)

Each entry is binding for the backend. The UI only reflects these; the server enforces them.

## Approved

| Date | Decision | Detail |
|---|---|---|
| 2027-01-02 | Order intervention | Admin only. Support and Finance may recommend or escalate; cancelling an order in progress, forcing a refund, and releasing or reversing Shield-protected money are done by a full admin and written to the audit log. `order.intervene` stays admin-only in `lib/staff-roles.ts`. |
| 2027-01-02 | Dual approval | Refunds and payouts above a set amount need a second, different staff member to approve. Below the limit one authorised person decides. **The amount is not set yet** (see Open). The requester can never be the approver. Actions respond `outcome: "awaiting_approval"`. |
| 2027-01-02 | Listing slots (individual) | Fixed limit of 4. Pending, approved and live listings use a slot; sold and rejected listings free it. The server returns `listingSlots {used,max}` and rejects a fifth listing. |
| 2027-01-02 | Low stock | Both: a platform default number (set in admin settings) that a seller can override per product with their own alert level. Low stock means stock at or below the effective level. |
| earlier | Return and fitment window | 5 days from delivery. |
| earlier | Conditions | New and Tokunbo (Used) only. |
| earlier | Coupons | Platform coupons only; sellers cannot create codes. |

## Still open (business rules)

1. The refund and payout amount above which a second approver is required (and whether it differs for refunds and payouts).
2. The platform default low-stock number.
3. Commission rate(s) and whether they differ for merchants, distributors and individuals; VAT rate per country; maximum discount percentage (UI currently reads `maxDiscountPercent`).
4. Dealer rules: who may invite, whether invites need the distributor to be verified first, tiers, and trade-price visibility.
5. Support, Finance and Moderator action lists: `money.decide`, `report.resolve`, `review.remove`, `delivery.manage`, `campaign.manage` are still proposals.
