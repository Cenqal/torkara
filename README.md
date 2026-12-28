# Tòrkárà — Next.js frontend (Phase 1)

React 19 + TypeScript + Next.js App Router. Frontend only: no backend, API, database or auth service.
The marketplace is fully designed and **empty**. All data comes through `lib/data/index.ts`, whose functions
currently resolve to empty results. Replace those bodies with real requests when the backend exists.

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Phase 1 (this delivery)
Home, search, category, categories, flash sales, offers, bulk quotes, product detail, sellers, store profile,
About, Help Center (index, topics, articles, search), Contact, Fees, Legal (all policies), Seller Center,
seller verification requirements, sign in, sign up, cart, not-found, cookie banner/preferences.

## Phase 2+ (not yet built)
compare, advertise/Spotlight, track, resolution, checkout, seller registration questionnaire, seller login, reset,
promo, following, and every dashboard (buyer, individual seller, merchant, distributor, admin), open for review.
Links to these currently 404.

## Backend-only (UI present, action disabled via `PendingButton`)
Sign in/up, add to cart, offers, follow, messaging, reviews, reporting, contact form submit, help feedback.

## Security
No secrets in code. `.env*` is git-ignored; `.env.example` lists names only. Nothing is stored in localStorage
except the cookie-consent choice. Authorisation, roles, payments and rate limits must be enforced server-side.
