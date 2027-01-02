# Authentication contract (frontend to backend)

Status: **contract only. The UI for sign-in, sign-up, reset, terms review and staff sign-in exists; none of it talks to a server yet** (forms do not pretend to succeed). Decisions are recorded in `docs/DECISIONS.md`. The server must meet every rule in `docs/ADMIN_API.md` ("Mandatory backend requirements") and the Secure Coding Rulebook.

## Decisions
- **Session type:** server-side sessions. A random session id in an `HttpOnly; Secure; SameSite=Lax` cookie (`__Host-` prefix). Stored and revocable on the server. No tokens or credentials in localStorage, sessionStorage or URLs.
- **Lifetimes** (owner answer read as idle / absolute): customers and sellers 24 hours idle, 7 days absolute; staff 2 hours idle, 8 hours absolute. Renew the idle timer on use, never past the absolute limit. Sensitive actions (password change, payout destination, wallet PIN change) ask for the password again.
- **Staff second factor:** authenticator app (TOTP) required for every staff account. Backup codes issued once at enrolment.
- **Access gate:** a signed-in user reaches their dashboard after two things only: verified email and accepted current Terms and Privacy Policy (18+ confirmed). Everything else is asked when needed: wallet PIN before a wallet payment or withdrawal, NIN before selling or withdrawing, seller verification before a store goes live.
- **Email verification:** a 6-digit code (same pattern as password reset), not a link. Approved.
- **Seller email timing:** a seller does not need a verified email to submit the Seller Center form. The email must be verified before the application is reviewed; the review queue shows only applications with a verified email.
- **Email provider:** Resend (transactional email: verification and reset codes, staff invitations, notices). **No phone or SMS verification**, at launch or as a requirement; the phone number stays an optional contact field and no SMS provider is needed.
- **Passwords:** Argon2id (or bcrypt at a strong cost). Minimum 8 characters (the sign-up, reset and Settings forms all say so); the server may require more. Check against common-password lists. Never log or return them.

## Common rules
- `GET /auth/csrf` returns `{token}` and sets the CSRF cookie. Send it as `X-CSRF-Token` on every POST, PUT and DELETE (the client already does this).
- Errors: `{error:{code,message,fields?}}`. Sign-in, reset and verification errors are **generic** ("Those details did not work") and never reveal whether an email exists.
- Rate limits and lockout per account and per IP on sign-in, code send, code check, reset and staff 2FA. Codes: 6 digits, single use, expire in 10 minutes, at most 5 attempts, stored hashed.
- Every auth event (success, failure, reset, role change, session revoke) is audit-logged. Regenerate the session id on sign-in and on privilege change.
- Responses that confirm sending a code or reset are identical whether or not the account exists.

## Endpoints
| Flow | Endpoint | Notes |
|---|---|---|
| Sign up (individual) | `POST /auth/signup {firstName,lastName,username,gender,email,phone?,password}` | Creates an unverified account, sends a 6-digit email code. Usernames are unique and can never be changed. `201 {reference}` |
| Sign up (seller) | `POST /auth/seller-signup {…four steps of Seller Center…}` | Multipart for documents via `POST /me/uploads` references. Creates the account and a verification application (`pending_verification`). The email code can be entered after submitting; the application enters review only once the email is verified. Store goes live only after an admin approves. |
| Google | `GET /auth/google/start`, `GET /auth/google/callback` | Server-side OAuth with state and PKCE. Links by verified Google email. A new Google user still completes the terms review. Never expose client secrets. |
| Verify email | `POST /auth/email/verify {email,code}`, `POST /auth/email/resend {email}` | On success marks email verified and starts the session. Generic responses. |
| Sign in | `POST /auth/signin {identifier,password}` | `identifier` is email or username. Returns `{session:{requires:"terms"|"totp"|null}}`. |
| Terms review | `GET /me/terms` → `{required:[{document,version}]}`, `POST /me/terms/accept {versions:[…], confirmedAge18:true}` | The server stores document versions and time. Required again when versions change. Until accepted, every `/me` call except these returns `403 {code:"terms_required"}`; the UI sends the user to `/terms-review`. |
| Session | `GET /auth/session` → `{account:{reference,type,displayName},requires?}`; `POST /auth/signout` | `type`: individual, merchant, distributor. The UI learns what to show from this; the server still enforces everything. |
| Password reset | `POST /auth/reset/request {email}`, `POST /auth/reset/verify {email,code}` → `{resetToken}` (single use, 15 min), `POST /auth/reset/complete {resetToken,password}` | Matches the existing three-step page. Completing revokes every other session. Generic responses. |
| Change password | `POST /me/password {current,next}` | Revokes other sessions. |
| Sessions | `GET /me/sessions`, `DELETE /me/sessions/{reference}` | Optional "where you are signed in". |
| Staff invitation | `POST /admin/staff/invitations {email,role}` (exists in the admin contract); `POST /staff/invitations/accept {token,password}` | Admin only to invite. The email holds a single-use, 72-hour link of the form `/staff/invite#token=…`; the token is in the URL fragment (never sent to a server or logs) and the page removes it from the address bar at once. Accepting sets the password and opens a partial session that can only enrol TOTP. The invited role is never editable by the invitee. |
| Staff sign-in | `POST /staff/signin {email,password}` → `{requires:"totp"}`; `POST /staff/totp {code}` | Staff use separate endpoints and cookie scope; idle and absolute limits above. Failed attempts lock the account and notify admins. |
| Staff enrolment | `POST /staff/totp/enrol/start` → `{secret,otpauthUri}`, `POST /staff/totp/enrol/confirm {code}` → `{backupCodes}` | Shown once. Also used when sign-in returns `requires:"totp_enrolment"` (the UI sends the user to `/staff/invite` with no token, at the authenticator step). |

## Frontend behaviour (already built or required)
- Built: sign-in, sign-up, seller sign-in and sign-up, reset (email, code, new password), terms review. Those forms validate but do not submit anywhere yet.
- Built and wired to `lib/auth/services.ts` (they call the endpoints above and show "This is not available yet. Nothing was changed." until a server exists): `/verify-email` (email plus 6-digit code, resend), staff sign-in with the authenticator step (`/staff/signin`), and the staff invitation page with password, authenticator enrolment and backup codes (`/staff/invite`). Backup codes are 10 single-use 6-digit numbers (so they fit the same six boxes); `POST /staff/totp` must accept either an authenticator code or an unused backup code, and mark a used backup code as spent.
- **Still to connect:** after sign-up the server should send the user to `/verify-email` (for sellers, after submitting); `email_unverified` on sign-in should do the same. Sign-up and sign-in forms do not call the server yet. The access gate in the UI is convenience; the server returns `terms_required` or `email_unverified` (`403`) and must not rely on the UI.
- The UI must never store credentials, must clear in-memory CSRF on sign-out, and must treat any `401` as signed out.

## Decisions still needed
1. The sender domain and addresses for Resend (for example a no-reply address on the Tòrkárà domain), and SPF, DKIM and DMARC set up through Cloudflare DNS. Not chosen yet.
2. Resend is a new third-party service outside the listed stack (Next.js, Node.js, MongoDB, Bachs, Cloudflare, GitHub). The API key lives only in server environment variables, never in the frontend or the repository.
