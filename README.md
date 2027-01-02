# Tòrkárà — Next.js frontend 

React 19 + TypeScript + Next.js App Router. Frontend only: no backend, API, database or auth service.
The marketplace is fully designed and **empty**. All data comes through `lib/data/index.ts`, whose functions
currently resolve to empty results. Replace those bodies with real requests when the backend exists.

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## What is built
**Public site:** home, search, categories, flash sales, offers, bulk quotes, product detail, compare, Spotlight (advertise),
order tracking, sellers, store profiles, following, Disputes info, About, Help Center, Contact, Fees, Legal, Seller Center,
verification requirements, checkout and order-confirmed screens, cart, cookie banner.

**Sign-in and registration:** sign in, sign up, Seller Center sign in, 10-step seller registration, password reset, staff sign in.

**Dashboards** at `/dashboard/<buyer|merchant|distributor|admin>/...` (every page of each, empty states only).
Index at `/dashboard` lets you open any of them.

> **Dashboards are open for review.** They render without a session. Before connecting a backend, remove this by
> adding server-side authentication and role checks in `app/dashboard/[role]/[[...tab]]/page.tsx`
> (and hide `/dashboard` and `/staff/signin` from the public). Never rely on client-side role checks.

Detail pages that need a record (an order, a case, a seller, a user, a buyer profile) show their "not found" state
because there are no records yet.

## Backend-only (UI present, action disabled via `PendingButton`)
Sign in/up and reset, staff sign in, cart, checkout and payment, offers and quotes, follow, messaging, reviews, reporting,
contact and help feedback, wallet and PIN, seller verification (KYB/KYC) and document uploads, orders and returns,
GIG Logistics quotes/bookings/tracking, payouts, promotions/ads booking, admin actions (suspend, approve, refund, release),
roles and permissions, rate limits, and file/MIME checks. The frontend does not enforce any of these.

## Security
No secrets in code. `.env*` is git-ignored; `.env.example` lists names only. Nothing is stored in localStorage
except the cookie-consent choice. Authorisation, roles, payments and rate limits must be enforced server-side.

## Forms and validation
- Required fields show a red asterisk (`components/ui/Req.tsx`, `.req`).
- One validation style everywhere (`lib/validate.ts`, `.ferr`): red text under the field, red border, checked on leaving a field and on submit, cleared as the person corrects it. This is convenience only; the server must validate everything again.
- Every product listing form (individual, merchant, distributor) has a required Vehicle Type (Car, Bus, Truck, Trailer, Motorcycle, Tricycle) and an optional SKU.
- Flash Sales are per fixed-price product, 1 to 7 days, chosen by the seller.

## Notifications, loader and profile look
- One toast component (`components/ui/Toast.tsx`), styled like the original design: navy pill for success and info, orange pill for errors and warnings, one short line, tap to dismiss, 2.8 seconds (4 for errors). `useToast().success/error/warning/info(text)` or `notify(kind, text)` outside React.
- The loader shows on the first load of each visit (`components/layout/Loader.tsx`, `SplashLoader.tsx`).
- Merchant and distributor store profile settings are in Settings → Storefront (no longer a sidebar item).
- An individual's chosen character and background show on the header account button and the dashboard sidebar. Until accounts exist this is remembered in the browser only (`components/profile/ProfileContext.tsx`). Merchants and distributors show their uploaded store logo (`logoUrl` on `DashShell`) once a backend supplies it.
- Review access: the footer no longer links to dashboards. Open them by URL: `/dashboard/buyer`, `/dashboard/merchant`, `/dashboard/distributor`, `/dashboard/admin`, and the sign-in step at `/terms-review`. These open without a session only for review; the backend must require sign-in.

## Authentication layout
- `components/auth/AuthFrame.tsx` is the one layout for every sign-in and sign-up page. On large screens the hero is fixed to the viewport at the same size on all pages. Buyer sign up and sign in (`scrollRight`) scroll only the right-hand column; Seller Center pages keep their normal page scroll and one-question-at-a-time flow.
- Password fields use `components/ui/PasswordField.tsx` (eye / eye-off). Phone fields use `components/ui/PhoneField.tsx` (flag and dialling code only). Flags are emoji; some Windows browsers draw them as letters, which a native dropdown cannot avoid.
- New individual accounts start with the first profile character (`DEFAULT_CHARACTER` in `components/profile/ProfileContext.tsx`). The backend must save character 0 at registration. The person can change it in Settings.

## Who is logged in (profile display)
`lib/session.ts` `useViewer()` decides what the header and dashboard profile picture show: individual → character, merchant/distributor → uploaded store logo (store placeholder until uploaded), admin → shield, logged out → generic person icon. With no sign-in yet it is read from the dashboard route being viewed; replace it with the real session (account type and `logoUrl`) when accounts exist. `components/profile/ProfileBadge.tsx` renders it.

## Terminology
"Disputes" is the only term used for order problems in every dashboard (route `/dashboard/{merchant|distributor}/disputes`).

## Dashboard welcome, date and header
- Overview heading is "Welcome back, <name>" (`components/dashboard/WelcomeHeading.tsx`). `useViewer().displayName` must supply the first name (individual) or business name (merchant, distributor); Admin always shows "Admin". With no name available it shows "Welcome back" only, never a placeholder.
- The date under it updates itself at midnight and when the tab returns to view.
- When logged in, the header shows a notifications button right beside the profile picture.

## Notification receipts
`components/dashboard/shared/Receipts.tsx`: a wallet notification (`AppNotification` kind `wallet`) opens as a transaction receipt (reference, date, type, method, status, balance after). An order notification (kind `order`) opens as an itemised receipt of every product bought. `listNotifications()` in `lib/data` feeds `NotificationsPage`; it returns nothing until the notification service exists.

Transaction references on wallet receipts come from the payment processor (via the backend). The frontend never generates or invents one; the row is hidden until a reference exists.

## Staff roles (Master Dashboard) — UI only

`lib/staff-roles.ts` holds a fixed matrix for four predefined roles (Full admin, Support agent, Finance, Moderator): which sidebar sections open, which actions show, and whether sensitive details are masked (`seesSensitive`). The sidebar hides unauthorised sections, restricted routes render a "Not available for your role" state, and unauthorised buttons are hidden through `<Gate action=…>`. There is no per-person permission editing.
Until accounts exist the Master Dashboard opens as Full admin; pass the signed-in role to `StaffAccessProvider`. **This is not security.** The backend must read the role from the staff account and enforce this same matrix on every request (sections, actions, and masking of sensitive data).

## Approved future work and open decisions

- **Homepage banner management (approved, not yet built).** Authorised staff will manage the public banner below Shop by Category (announcements and advertisements, scrolling right to left): create, edit, activate, deactivate and reorder messages. This is separate from inbox announcements (Announcements page), which post to users' notification inboxes. Today the banner shows fixed platform messages (`components/layout/AnnouncementTicker.tsx`).
- **Wallet deposit methods.** The Deposit card shows Card / Bank transfer / USSD as the approved design. These are not confirmed payment capabilities. Reconcile them with the methods Bachs.io actually supports per country once integration is final.
- **Staff roles.** Four fixed roles in `lib/staff-roles.ts`. The Master Dashboard opens as Full admin until backend authentication supplies the signed-in staff member's role; restrictions only take effect then, and the backend must enforce them.
- **Admin Orders "Intervene".** `order.intervene` is Admin only (approved, docs/DECISIONS.md). Approval limits are ₦100,000 for refunds and ₦250,000 for payouts, configurable in Platform settings. Audit trail and server-side authorization are mandatory backend requirements (docs/ADMIN_API.md).

## Sign-in flow states built for review

- **Account menu** (`components/layout/AccountMenu.tsx`): the header Account pill opens a menu when someone is signed in (name and account type, Tòrkárà Wallet, My dashboard, profile or storefront, Settings, Account security, Wishlist for individuals, Sign out). Today "signed in" is derived from the dashboard route, so it shows on the dashboards. Name, wallet balance and Sign out need the real session.
- **One last step** (`/terms-review`, `components/auth/TermsGate.tsx`): after sign-in or sign-up and before any dashboard, the person reads the Terms of Use and Privacy Policy, ticks both boxes and presses Accept and continue. `lib/auth-flow.ts` holds `needsTermsReview`, `termsGateHref` and the rules for wiring it. Nothing redirects here yet because there is no sign-in. When authentication is added: the server must store the acceptance (documents, version, date, time) and return it with the session, the client redirects here while it is missing or out of date, and the server must refuse dashboard data until the current terms are accepted. Check that this step appears between sign-in/sign-up and the dashboard.

- The Tòrkárà store profile exists only to post announcements (admin Announcements page, sent from the Tòrkárà account to every inbox). It never lists or sells products, so there is no product form in the Master dashboard.

- Content controls in the Master dashboard: Advertising > Campaigns (stop or remove any campaign), Advertising > Advertisers (block an account from advertising), and a "Profile content" card on Users and Merchants and distributors (remove bio, photo or banner with a reason). All are disabled placeholders; the backend must enforce them, log them in the audit log and notify the owner. Admin and Moderator roles can use profile moderation.

- Master dashboard > Tòrkárà store edits the official storefront (logo, banner colour, link, bio, About). It is only the identity announcements are posted from; admin role only for now.

## Full-screen loader
Ported unchanged from the original design (`components/layout/Loader.tsx`, `lib/loader.ts`, CSS in `app/globals.css`). It is part of the server-rendered HTML (already visible in the first paint, so the page is never seen before it) and stays until the app has hydrated and the load timer ends; on every full page load ("Checking your terms", then the page message) and for real operations through `runWithLoader(message, operation)`, which hides it on success and on failure and re-throws errors. Presets are in `LOADER_MESSAGES` (sign in/out, PIN, order, payment, application, products). It is not used for ordinary navigation (thin top bar only), and nothing is wired to PIN, order or payment buttons yet because they are disabled until the backend exists; wrap the real calls with `runWithLoader` when they are added.

## Sign-up and sign-in forms
Buyer sign-up is one page in three groups (About you, Contact, Password) with live completion in the hero, checks as fields are left, and a password checklist. Buyer and Seller Center sign-in are single screens (email and password together). Seller Center registration keeps all twelve questions, grouped into four steps (Your business, Owner and sign-in, What you sell, Verify and submit) with a step indicator. Shared pieces are in `components/auth/formkit.tsx`. Heroes, routes, fields and validation rules are unchanged; nothing submits without a backend.

- Age confirmation ("I confirm that I am at least 18 years old") is asked once, as the first question of the One last step screen (`/terms-review`), for every account including Google sign-ups. The backend must store it with the date, time and version, and refuse dashboard data until it and both documents are accepted.

## Sign-in and sign-up routes and names
The terms review (`/terms-review`) is one form: 18+ confirmation, Terms of Use and Privacy Policy together; Continue needs all three. Auth heroes show no progress indicators.
Routes are `/signup`, `/signin`, `/seller/signup`, `/seller/signin`, `/staff/signin` and `/reset`. The old `/login`, `/seller/login`, `/seller/register` and `/staff` paths were removed and are not redirected. On large screens the hero of every auth page (including reset password, terms review and staff sign in) is fixed to the window and only the form column scrolls.

Usernames (buyer username and store username) cannot be changed once chosen; they are read-only in Settings. `lib/availability.ts` is where the live check goes: sign-up asks it as soon as a valid username, store username or business name is typed, shows "available" or "taken" only when the server answers, and blocks Continue when it says taken. Until the server exists it returns no answer and shows nothing. The backend must also enforce uniqueness on submit, case-insensitively.

Loader policy: the full-screen loader shows when the site opens, on every reload, and when an important action starts. Product cards are marked `data-tkload="Loading this item"`, so clicking one shows the loader until the product page opens (with a 10 second safety timeout). Payment and other transactions use `runWithLoader` once they exist. Ordinary navigation shows no loader and no top bar.


## Admin Dashboard backend readiness

The Master Dashboard is frontend-complete: every list has columns, search, status tabs with counts, sorting and pagination; records open to a detail page with history and role-gated actions (confirm step and required reason); forms validate and call services; loading, empty, error and success states exist. Nothing is simulated: with no `NEXT_PUBLIC_API_BASE_URL` every call fails as "not connected", lists show their empty state, and actions say nothing was changed. Overview, sidebar badges and stat tiles read one `GET /admin/summary`. The full contract, endpoints, action list, open decisions and untestable items are in `docs/ADMIN_API.md`. Detail URLs are `/dashboard/admin/<section>/view/<resource>/<reference>`. New nav item: Staff (`/dashboard/admin/staff`). Six new proposed role actions in `lib/staff-roles.ts` need owner approval.

## Account dashboards backend readiness (Individual, Merchant, Distributor)

Orders, offers, disputes and returns, reviews, listings/inventory/catalogue, saved, garage, wallet (deposit, withdraw, PIN setup), messages, notifications, promotions, advertising, dealers, reports, and the Settings sections for payments, NIN, password, notification preferences and addresses are wired to typed services under `/me/...`. With no `NEXT_PUBLIC_API_BASE_URL` they show honest empty states and say nothing was changed. Contract, tile keys, endpoints, open decisions and gaps: `docs/ACCOUNT_API.md`. Role-based UI is convenience only; the server must enforce every rule.

