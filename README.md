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
> (and hide `/dashboard` and `/staff` from the public). Never rely on client-side role checks.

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
- Every product listing form (individual, merchant, distributor, admin official store) has a required Vehicle Type (Car, Bus, Truck, Trailer, Motorcycle, Tricycle) and an optional SKU.
- Flash Sales are per fixed-price product, 1 to 7 days, chosen by the seller.
