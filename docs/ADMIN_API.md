# Tòrkárà Admin Dashboard: frontend and backend contract

Status: **the frontend is ready; no endpoint below exists yet.** Every call is PROPOSED. Until `NEXT_PUBLIC_API_BASE_URL` is set the
dashboard sends nothing, shows its honest empty states, and every action or form reports "This is not available yet. Nothing was changed."
The frontend never invents a record and never reports a success the server did not confirm.

## Where things live

| What | Where |
| --- | --- |
| Record types, list/detail/action/summary/settings contracts | `lib/admin/types.ts` |
| API client (base URL, cookies, CSRF, idempotency, error normalisation) | `lib/admin/api.ts` |
| One service per resource, plus summary, settings, lookup, staff, moderation | `lib/admin/services.ts` |
| Data hooks (`useAdminList`, `useAdminDetail`, settings, summary) | `lib/admin/hooks.ts` |
| Column sets, detail fields, actions (with permissions and reason rules) per resource | `components/dashboard/admin/defs.tsx` |
| Shared UI: list, detail, action dialog, form, states | `components/dashboard/admin/*` |
| Summary provider (Overview, sidebar badges, stat tiles) | `components/dashboard/admin/SummaryContext.tsx` |
| Role matrix (the backend must enforce the same) | `lib/staff-roles.ts` |

Adding a resource: add its record type and key in `types.ts`, add its entry in `defs.tsx`, and place `<ResourceList resource="…" />` on a page. Nothing else.

## Conventions

* Base URL: `NEXT_PUBLIC_API_BASE_URL` (public, not secret). HTTPS only in production.
* Session: HttpOnly, Secure, SameSite cookie set by the backend. The client sends it with `credentials: "include"`. No token is stored in the browser.
* CSRF: the client fetches `GET /auth/csrf` → `{ "token": string }` once, keeps it in memory, and sends it as `X-CSRF-Token` on every non-GET request. CORS must allow the site origin with credentials and the headers `Content-Type, X-CSRF-Token, Idempotency-Key`.
* Idempotency: every POST/PUT carries an `Idempotency-Key` (UUID). The backend must return the original result for a repeated key.
* Records are identified by `reference` (for example `TKR-ORD-2026-000001`), never by a database id.
* Timestamps ISO 8601 UTC. Money is `{ amount, currency }` in the major unit.
* Errors (non-2xx): `{ "error": { "code": string, "message": string, "fields"?: { [field]: string } } }`. 400/422 with `fields` maps to inline field errors. 401 → "session ended". 403 → "no permission". 404 → not found. 429 → rate limited. 5xx: never include internals.
* **Authorisation is the backend's job.** The interface hides what a role cannot use, but the server must check the staff role on every request, reject what the role may not do, and write an audit record.

## List endpoint

`GET /admin/{resource}?search=&tab=&filter[x]=&sort=&dir=&page=&pageSize=` →

```json
{ "items": [ /* records */ ], "total": 0, "page": 1, "pageSize": 20, "counts": { "all": 0, "<tabKey>": 0 } }
```

`counts` has one number per status tab and must come from the same query as the Overview queue number for that section. `pageSize: 0` is used by `GET /admin/{resource}/export` (CSV, `Content-Disposition` with a file name); export is available to roles with `export.csv`.

## Detail endpoint

`GET /admin/{resource}/{reference}` → `{ "record": R, "timeline": [{ "at", "actorName"?, "event", "note"? }], "allowedActions": ["approve", "reject"] }`.
`allowedActions` is the server's authoritative list for this record in its current state and for the signed-in staff member. The interface shows a button only if the role matrix allows it **and** the key is in this list.

## Action endpoint

`POST /admin/{resource}/{reference}/actions/{action}` with body `{ "reason"?: string, "fields"?: { [name]: string | number } }` →
`{ "outcome": "done" | "awaiting_approval", "status": string, "message"?: string, "auditReference": string }`.

* `reason` is required (min 10 characters) for destructive or sensitive actions; the server must enforce this too.
* Money actions (`refund`, `decide`, `approve` on withdrawals, `mark-paid`, `freeze`) must check limits and may answer `awaiting_approval` (second approver). The UI then says "Recorded. It needs a second approval before it takes effect."
* The server decides amounts, balances and Shield release. The frontend sends intent only.

## Create endpoint

`POST /admin/{resource}` → `{ "reference", "outcome", "message"?, "auditReference" }` for: `announcements`, `ad-products`, `ad-bundles`, `promotions` (campaigns, `status: "draft" | "publish"`), `influencers`, `coupons`. Bodies are the form fields in `components/dashboard/pages/admin/*.tsx`.

## Other endpoints

| Call | Purpose |
| --- | --- |
| `GET /admin/summary` | `AdminSummary`: counts, Shield totals, queues by section slug, orders by status, recent activity, delivery, revenue, tax and promotion figures |
| `GET /admin/settings`, `PUT /admin/settings { patch, reason? }` | `commissionRates {merchant,distributor,individual,officialStore}`, `vatRates` (by jurisdiction), `discountRules {maxWithoutApprovalPercent, absoluteMaxPercent (fixed 50, read-only)}`, `approvalLimits {refund, payout}` (NGN), `lowStockDefault`, `adRules`. Every change needs a reason and is audited; commission changes apply to future orders only |
| `GET /admin/lookup?reference=` | → `{ reference, resource }`; 404 only when nothing matches; every lookup is audited |
| `POST /admin/staff/invitations { email, role }` | invite staff |
| `POST /admin/profile-content/removals { account, part, reason }` | remove a bio, photo or banner |

## Resources and actions

| Resource | Read | Actions (`…/actions/{key}`) |
| --- | --- | --- |
| `users` | `GET /admin/users`, `GET /admin/users/{reference}` | `approve-closure`, `decline-closure`, `restore`, `suspend` |
| `sellers` | `GET /admin/sellers`, `GET /admin/sellers/{reference}` | `restore`, `suspend` |
| `applications` | `GET /admin/applications`, `GET /admin/applications/{reference}` | `approve`, `reject`, `request-info` |
| `stores` | `GET /admin/stores`, `GET /admin/stores/{reference}` | `remove-banner`, `remove-bio`, `remove-photo`, `restore`, `suspend` |
| `listings` | `GET /admin/listings`, `GET /admin/listings/{reference}` | `approve`, `reject`, `remove`, `restore`, `sellerType` |
| `orders` | `GET /admin/orders`, `GET /admin/orders/{reference}` | `add-note` (`order.note`), `escalate` (`order.escalate`), `cancel`, `pause-shield`, `resume-shield` (`order.intervene`), `refund` (`money.decide`). Note and escalate never change order state or money; list tab `escalated` and field `escalated` |
| `shipments` | `GET /admin/shipments`, `GET /admin/shipments/{reference}` | none (read only) |
| `measurements` | `GET /admin/measurements`, `GET /admin/measurements/{reference}` | `accept`, `correct` |
| `disputes` | `GET /admin/disputes`, `GET /admin/disputes/{reference}` | `decide`, `request-evidence` |
| `returns` | `GET /admin/returns`, `GET /admin/returns/{reference}` | `approve`, `reject` |
| `transactions` | `GET /admin/transactions`, `GET /admin/transactions/{reference}` | none (read only) |
| `wallets` | `GET /admin/wallets`, `GET /admin/wallets/{reference}` | `freeze`, `unfreeze` |
| `withdrawals` | `GET /admin/withdrawals`, `GET /admin/withdrawals/{reference}` | `approve`, `reject` |
| `reports` | `GET /admin/reports`, `GET /admin/reports/{reference}` | `assign-me`, `reopen`, `resolve` (`report.resolve`, Support), `escalate` (`report.escalate`, Moderator: sets status `escalated` for Support; a moderator can never close a report), `return` (`report.resolve`, Support: returns an `escalated` report to the moderators with a required explanation; status `returned`; a moderator may escalate it again) |
| `reviews` | `GET /admin/reviews`, `GET /admin/reviews/{reference}` | `remove`, `restore` |
| `feedback` | `GET /admin/feedback`, `GET /admin/feedback/{reference}` | none (read only) |
| `ad-campaigns` | `GET /admin/ad-campaigns`, `GET /admin/ad-campaigns/{reference}` | `approve`, `reject`, `remove`, `stop` |
| `ad-performance` | `GET /admin/ad-performance`, `GET /admin/ad-performance/{reference}` | none (read only) |
| `ad-products` | `GET /admin/ad-products`, `GET /admin/ad-products/{reference}` | `reactivate`, `retire` |
| `ad-bundles` | `GET /admin/ad-bundles`, `GET /admin/ad-bundles/{reference}` | `reactivate`, `retire` |
| `advertisers` | `GET /admin/advertisers`, `GET /admin/advertisers/{reference}` | `block`, `unblock` |
| `promotions` | `GET /admin/promotions`, `GET /admin/promotions/{reference}` | `end`, `pause`, `publish`, `resume` |
| `promotion-requests` | `GET /admin/promotion-requests`, `GET /admin/promotion-requests/{reference}` | `approve`, `reject` (`promotion.approve`, Admin only). Record carries `requestedPercent` and, once decided, `decidedBy`, `decidedAt`, `decisionReason`; the server also stores the product reference. Requests exist only for discounts above 30% and up to 50%; above 50% the seller call is refused (422) and no request is created; the server, not the UI, enforces the limits (read from `discountRules`) |
| `dealers` | `GET /admin/dealers`, `GET /admin/dealers/{reference}` | `verify`, `reject`, `authorize`, `set-tier {tier:1|2|3}`, `suspend`, `restore`, all `dealer.decide` (Admin only) with a required reason. Record: `status` (`invited|submitted|in_review|verified|authorized|rejected|suspended`), `priceTier?`, `invitedBy*`, `documents[]` (signed `viewUrl`, private), `decidedBy/At/Reason`. `timeline` and the audit log hold every approval, rejection and tier change with administrator and reason. A dealer invitation creates a record in `invited` with no tier and no trade pricing; verification does not set a tier; the tier is set only by `set-tier` |
| `flash-sales` | `GET /admin/flash-sales`, `GET /admin/flash-sales/{reference}` | `feature`, `remove`, `unfeature` |
| `coupons` | `GET /admin/coupons`, `GET /admin/coupons/{reference}` | `disable`, `enable` |
| `influencers` | `GET /admin/influencers`, `GET /admin/influencers/{reference}` | `end`, `mark-paid` |
| `announcements` | `GET /admin/announcements`, `GET /admin/announcements/{reference}` | `retract` |
| `staff` | `GET /admin/staff`, `GET /admin/staff/{reference}` | `change-role`, `remove`, `restore`, `suspend` |
| `audit` | `GET /admin/audit`, `GET /admin/audit/{reference}` | none (read only) |

Role → action matrix: `lib/staff-roles.ts`. Approved assignments (docs/DECISIONS.md): `order.intervene` and `campaign.manage` Admin only; `money.decide` Finance; `report.resolve` and `delivery.manage` Support; `review.remove` Moderator. Admin keeps overall authority. Support investigates, communicates and escalates but cannot change order states. Four roles only; no Operations or Marketing role.

## Mandatory backend requirements (audit trail and authorization)

These are not optional. The UI hides buttons for convenience only; none of it is security.

**Authorization (every endpoint, every time)**
1. Authenticate the staff member on the server, load their role from the database, and check the permission for the exact action (`lib/staff-roles.ts` is the reference matrix). Never trust a role, permission, amount or id sent by the client.
2. Check the record too: the action must be valid for the record's current state (for example `verify` only when `submitted`). Return 403 for missing permission and 409 for a wrong state.
3. Separation of duties: the requester of a refund or payout can never be its approver; the second approver must hold `money.decide`. Above the configured `approvalLimits` the action stays `awaiting_approval` until a second, different authorised person approves.
4. `order.note` and `order.escalate` must never change order state, Shield state or money. `promotion.approve` and `dealer.decide` are Admin only. Any authorised Admin holding `promotion.approve` may approve a discount; it is not tied to a named person.
5. Business limits are enforced on the server from `settings` (discount over 50% refused, 30 to 50% becomes a request, invites never verify a dealer or set a tier, price tier changes only through `set-tier`).

**Audit trail (append-only)**
1. Every staff action, successful or refused, and every approval, rejection, tier change, discount decision, order escalation, note, report escalation or return, settings change and money decision writes one audit record in the same transaction as the change.
2. Each record holds: a public `auditReference`, timestamp (server clock), acting staff reference and role, action key, resource and reference, the reason text, before and after values for changed fields, outcome, and request id. Discount decisions also store the product, requested discount and decision; dealer decisions store the dealer, status and tier changes.
3. Records are append-only: no update or delete through any API or admin role, and no "silent" operation. Administrators cannot bypass or disable auditing; a failed audit write fails the action.
4. Every action response returns the `auditReference`. The Audit log resource reads this same data, and `timeline` on a record is derived from it.
5. Audit data is protected like financial data: restricted read access, retained per policy, and never edited by support tooling.

## Consistency rules for the backend

1. Overview tiles, `queues`, sidebar badges, tab `counts` and list `total` must come from the same queries. `queues.dealers` is the number of dealer applications in status `submitted` (equal to the `submitted` tab count of `/admin/dealers`); the Sellers sidebar badge shows `queues.sellers + queues.dealers`.
2. New registrations, listings, orders and transactions appear in their lists with no frontend change once the list endpoint returns them.
3. Sensitive fields (payout destinations, identity documents) are masked or served as short-lived signed links by the backend.
4. Every action and every lookup writes an audit record (actor, role, action, target reference, reason, before/after) that `GET /admin/audit` returns.

## Open decisions (owner)

* Values fixed in code today that should become settings: the public commission figure and VAT rates (`lib/content/policy.ts`; the public 5% is correct for all seller categories today), supported markets (`lib/content/countries.ts`), the 5-day return/fitment window, Shield timings, ad kinds and banner styles.
* Whether Full admin can change the owner or roles.

## Not testable without a backend

Real data flow, server validation messages, second-approval outcomes, CSV export files, signed document links, session expiry, role enforcement. The frontend behaviour for each (loading, empty, error, success) was verified against a throwaway local API that is not part of the repository.

## Remaining frontend gaps

* Revenue-over-time, impressions and clicks charts show their frames only; they need the `revenue.series` and per-campaign series once the backend provides them.
* Detail pages show the common fields and history; richer per-resource panels (evidence viewer for disputes, message threads for reports, document preview) depend on the backend's evidence and message endpoints.
* Order notes, dispute evidence threads and support replies need message endpoints that are not specified yet.
