# Account dashboards: backend contract (Individual, Merchant, Distributor)

Frontend-complete. Nothing is simulated: with no `NEXT_PUBLIC_API_BASE_URL` every call fails as "not connected", so lists show honest empty states, counts show "—", and actions/forms say "This is not available yet. Nothing was changed." Code: `lib/account/{types,services,hooks}.ts`, `components/dashboard/account/`, shared list/detail engine in `components/dashboard/admin/{ListView,RecordView}.tsx`.

## Rules the backend must enforce (the UI is convenience only)
- Every `/me/...` endpoint derives the account from the session cookie. The client never sends an account id, role, price total, balance or payment status.
- Records are identified by public `reference`, never DB ids. Authorise every reference against the session account (return 404, not 403, for other people's records).
- Roles: Individual may buy AND sell (listings, max slots); Merchant and Distributor are seller accounts. Reject seller-only endpoints for the wrong account type.
- Mutations: CSRF token (`GET /auth/csrf`, header `X-CSRF-Token`), `Idempotency-Key` on money and state changes, rate limits, generic errors `{code,message,fields?}`.
- Wallet: PIN hashed server-side (Argon2id), attempt limits; balance changes only from processor-confirmed events; deposit returns a `checkoutUrl`; withdrawals check PIN, saved account, limits, balance. Never invent provider capabilities (Bachs.io not finalised).
- Uploads: validate real MIME, size, safe server filenames, private storage for evidence and identity; never trust the browser's file type.
- Messages: strip phone numbers, emails and links server-side.
- Shield release amounts, fees, commission and VAT are server decisions.

## Lists: `GET /me/{resource}`
Query: `search, tab, page, pageSize, sort, dir`, plus filters. Response `{items,total,counts}` (`counts` per tab, must match the tab results). Detail `GET /me/{resource}/{reference}` → `{record,timeline,allowedActions}`. Action `POST /me/{resource}/{reference}/actions/{key}` body `{reason?,...fields}` → `{outcome,status,message?,auditReference}`. Create `POST /me/{resource}` → `{reference}`. Update `PUT`, remove `DELETE` on `/me/{resource}/{reference}`.

| Resource | Used by | Filters | Actions |
|---|---|---|---|
| orders | all | `side=buying|selling`, `reportable=true` (delivered, inside 5-day window) | confirm-fitment, request-return, cancel, mark-ready, accept-return, reject-return |
| offers | all | `side=made|received` | per def (accept/counter/decline/withdraw) |
| disputes | all | | buyer: add evidence/close; seller: respond |
| returns | sellers | | approve/reject |
| reviews | all | `kind=received` (sellers), tabs to_write/written (buyers), needs_reply/replied/low | submit, edit, delete (buyer); reply (seller). Sellers cannot delete reviews |
| products | all | `sellingMode`, `status` | submit, pause, resume, restock, mark-sold |
| saved | buyer | `kind=part|price_drop|seller` | remove |
| vehicles | buyer | | remove |
| wallet-activity | all | | none (processor references come from the processor) |
| bank-accounts | all | | create (`{bankName,accountNumber,holderName,pin}`, max 2), remove; masked on read |
| addresses | all | | create `{kind:"delivery"|"pickup",...}` |
| conversations | all | tab `unread` | see messages below |
| notifications | all | tabs unread/orders/updates | `mark-read` |
| dealers | distributor | | create `{email,tier}`, set-discount, suspend, restore, remove |
| seller-promotions | sellers | | create `{kind,product?,days?,valueType?,value,startsAt?,endsAt?}` (flash sale max 7 days; offer products excluded; one promotion per product) |
| seller-ads | sellers | | read only (campaigns are created in the Advertise flow) |

## Other endpoints
- `GET /me/summary` → counts, `salesThisMonth`, `ordersByStatus`, `monthly[6]`, `wallet.balance`, `recentOrders`, `profile` steps, `listingSlots {used,max}`, and `tiles` (numbers; page tiles read these keys; missing key shows "—"):
  `newOrders readyForPickup withCourier delivered offersOpen offersAccepted offersClosed offersSaved offersNew offersCountered offersAcceptedReceived offersAllReceived disputesOpen disputesAwaiting disputesUnderReview disputesResolved disputesClosed disputesNeedResponse disputesAll listingsPending listingsApproved listingsLive listingsSold productsAll productsLive productsLow productsOut promosActive promosScheduled promosAwaiting promosCompleted adsAll adsLive adsWaiting adsSpent dealers dealerInvites dealerOrders tradeVolume` (money tiles in naira).
- `GET /me/conversations/{ref}/messages`, `POST .../messages {text}`, `POST .../read`.
- `GET /me/wallet` → `{balance,walletId?,pinSet,bankAccounts[],maxBankAccounts}`; `POST /me/wallet/setup {pin,bankAccount?}`; `POST /me/wallet/pin {currentPin,newPin}` (attempt limits, hash only); `POST /me/wallet/deposits {amount,method}` → `{reference,checkoutUrl}`; `POST /me/wallet/withdrawals {amount,bankAccountReference,pin}`.
- `POST /me/uploads` multipart `file`+`purpose` (`product|evidence|identity|logo|pricelist`) → `{reference,name}`. Products and disputes reference uploads by `reference`; the UI shows a file as added only after this succeeds.
- `POST /me/products` body: title, partNumber?, sku?, vehicleType, category, fits[], condition (New|Tokunbo (Used)), description?, location?, shipment{weightKg,lengthCm,widthCm,heightCm,unitsPerPackage}, sellingMode (individual: always `offer`), price, stock, moq?, bulkTiers?, imageReferences[], `submitForReview`.
- `POST /me/disputes {orderReference,category,description,evidenceReferences[]}`; server checks ownership, delivered state and the 5-day window.
- `GET /me/reviews/summary`, `GET /me/reports?days=7|30|90`, `GET /me/reports/export?days=` (CSV), `PUT /me/offer-rules`.
- `PUT /me/profile`, `POST /me/password {current,next}` (min 8 chars, as shown in the UI), `POST /me/identity {nin}` (stored encrypted, never echoed), `GET|PUT /me/notification-preferences`.

## Open decisions for the owner
VAT switch wording and VAT by jurisdiction (pending professional tax confirmation); Bachs.io deposit methods (card, transfer, USSD are placeholders in the UI). Decided rules are in `docs/DECISIONS.md`.

## Rules the contract now carries (docs/DECISIONS.md)
- Products: optional `lowStockThreshold` on create/update; the server uses it or `lowStockDefault`. `stock === 0` is `out_of_stock`, a separate status; Low stock is `0 < stock <= level`.
- Promotions: a percentage above `discountRules.maxWithoutApprovalPercent` (30) and up to 50 is created as `awaiting_approval`; above 50 is refused (422). Commission is computed on the discounted price and reversed proportionately on refunds.
- Dealers: `POST /me/dealers {email}` only. The body has no tier. Record fields: `status` (`invited|verified|authorized|suspended|removed`, set by Tòrkárà) and `priceTier` (1 to 3, assigned by Tòrkárà). Only verified or authorized dealers can get a trade discount. Only verified distributors (and Tòrkárà admins) may invite. An invitation grants no verification or pricing: `POST /me/dealers {email}` creates an `invited` record with no tier. Tòrkárà admins verify or reject it and assign the tier in the admin Dealer applications list (`/admin/dealers`, see ADMIN_API.md); the distributor sees the result read-only.

## Remaining frontend gaps (honest)
Still showing "not available yet" on save because no contract exists for them yet: Settings → Account/profile details, Storefront (logo, banner, bio), Community, Preferences (language/country/currency), selling preferences, VAT switch, privacy (data download, account closure), connected apps, Terms and consent status. Product editing after creation is limited to the listed actions (no full edit form yet). Service reminders and fault-code lookup were removed from My garage until a contract exists.

## Untestable without a backend
Real persistence, session scoping, CSRF/idempotency behaviour, processor redirects and webhooks, upload scanning and storage, server-side message filtering, and every authorisation rule above. The UI was exercised against a throwaway mock API for list, search, sort, pagination, detail and action flows only.
