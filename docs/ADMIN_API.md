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
| `GET /admin/settings`, `PUT /admin/settings { patch, reason? }` | commission rate, VAT rates, max discount, ad rules |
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
| `orders` | `GET /admin/orders`, `GET /admin/orders/{reference}` | `add-note`, `cancel`, `pause-shield`, `refund`, `resume-shield` |
| `shipments` | `GET /admin/shipments`, `GET /admin/shipments/{reference}` | none (read only) |
| `measurements` | `GET /admin/measurements`, `GET /admin/measurements/{reference}` | `accept`, `correct` |
| `disputes` | `GET /admin/disputes`, `GET /admin/disputes/{reference}` | `decide`, `request-evidence` |
| `returns` | `GET /admin/returns`, `GET /admin/returns/{reference}` | `approve`, `reject` |
| `transactions` | `GET /admin/transactions`, `GET /admin/transactions/{reference}` | none (read only) |
| `wallets` | `GET /admin/wallets`, `GET /admin/wallets/{reference}` | `freeze`, `unfreeze` |
| `withdrawals` | `GET /admin/withdrawals`, `GET /admin/withdrawals/{reference}` | `approve`, `reject` |
| `reports` | `GET /admin/reports`, `GET /admin/reports/{reference}` | `assign-me`, `reopen`, `resolve` |
| `reviews` | `GET /admin/reviews`, `GET /admin/reviews/{reference}` | `remove`, `restore` |
| `feedback` | `GET /admin/feedback`, `GET /admin/feedback/{reference}` | none (read only) |
| `ad-campaigns` | `GET /admin/ad-campaigns`, `GET /admin/ad-campaigns/{reference}` | `approve`, `reject`, `remove`, `stop` |
| `ad-performance` | `GET /admin/ad-performance`, `GET /admin/ad-performance/{reference}` | none (read only) |
| `ad-products` | `GET /admin/ad-products`, `GET /admin/ad-products/{reference}` | `reactivate`, `retire` |
| `ad-bundles` | `GET /admin/ad-bundles`, `GET /admin/ad-bundles/{reference}` | `reactivate`, `retire` |
| `advertisers` | `GET /admin/advertisers`, `GET /admin/advertisers/{reference}` | `block`, `unblock` |
| `promotions` | `GET /admin/promotions`, `GET /admin/promotions/{reference}` | `end`, `pause`, `publish`, `resume` |
| `promotion-requests` | `GET /admin/promotion-requests`, `GET /admin/promotion-requests/{reference}` | `approve`, `reject` |
| `flash-sales` | `GET /admin/flash-sales`, `GET /admin/flash-sales/{reference}` | `feature`, `remove`, `unfeature` |
| `coupons` | `GET /admin/coupons`, `GET /admin/coupons/{reference}` | `disable`, `enable` |
| `influencers` | `GET /admin/influencers`, `GET /admin/influencers/{reference}` | `end`, `mark-paid` |
| `announcements` | `GET /admin/announcements`, `GET /admin/announcements/{reference}` | `retract` |
| `staff` | `GET /admin/staff`, `GET /admin/staff/{reference}` | `change-role`, `remove`, `restore`, `suspend` |
| `audit` | `GET /admin/audit`, `GET /admin/audit/{reference}` | none (read only) |

Role → action matrix: `lib/staff-roles.ts`. Actions marked *proposed* there (`order.intervene`, `money.decide`, `report.resolve`, `review.remove`, `delivery.manage`, `campaign.manage`) are not owner-approved yet.

## Consistency rules for the backend

1. Overview tiles, `queues`, sidebar badges, tab `counts` and list `total` must come from the same queries.
2. New registrations, listings, orders and transactions appear in their lists with no frontend change once the list endpoint returns them.
3. Sensitive fields (payout destinations, identity documents) are masked or served as short-lived signed links by the backend.
4. Every action and every lookup writes an audit record (actor, role, action, target reference, reason, before/after) that `GET /admin/audit` returns.

## Open decisions (owner)

* Who may use each order intervention, and the approval limit above which a refund, payout or withdrawal needs a second person.
* Whether the proposed actions above keep their proposed roles.
* Values fixed in code today that should become settings: commission rate and VAT rates (`lib/content/policy.ts`), supported markets (`lib/content/countries.ts`), the 5-day return/fitment window, Shield timings, ad kinds and banner styles.
* Whether Full admin can change the owner or roles.

## Not testable without a backend

Real data flow, server validation messages, second-approval outcomes, CSV export files, signed document links, session expiry, role enforcement. The frontend behaviour for each (loading, empty, error, success) was verified against a throwaway local API that is not part of the repository.

## Remaining frontend gaps

* Revenue-over-time, impressions and clicks charts show their frames only; they need the `revenue.series` and per-campaign series once the backend provides them.
* Detail pages show the common fields and history; richer per-resource panels (evidence viewer for disputes, message threads for reports, document preview) depend on the backend's evidence and message endpoints.
* Order notes, dispute evidence threads and support replies need message endpoints that are not specified yet.
