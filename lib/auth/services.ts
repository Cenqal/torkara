import { apiRequest, newIdempotencyKey } from "@/lib/admin/api";

/** Responses that only confirm something happened. The server never says whether an email address exists. */
export interface AuthAck { message?: string }
export interface TotpEnrolment { secret: string; otpauthUri: string }
export interface StaffSigninResponse { requires: "totp" | "totp_enrolment" | null }

/** Authentication endpoints (docs/AUTH_API.md). Errors surface as ApiError; "not connected" shows the honest message. */
export const authService = {
  /** POST /auth/email/verify { email, code } */
  verifyEmail: (email: string, code: string) => apiRequest<AuthAck>("POST", "/auth/email/verify", { body: { email, code } }),
  /** POST /auth/email/resend { email }: the reply is identical whether or not the account exists. */
  resendEmailCode: (email: string) => apiRequest<AuthAck>("POST", "/auth/email/resend", { body: { email } }),
  /** POST /staff/signin { email, password } */
  staffSignin: (email: string, password: string) => apiRequest<StaffSigninResponse>("POST", "/staff/signin", { body: { email, password } }),
  /** POST /staff/totp { code } (second step of staff sign-in) */
  staffTotp: (code: string) => apiRequest<AuthAck>("POST", "/staff/totp", { body: { code } }),
  /** POST /staff/invitations/accept { token, password }: the token comes from the invitation link and is single use. */
  acceptInvitation: (token: string, password: string) => apiRequest<AuthAck>("POST", "/staff/invitations/accept", { body: { token, password }, idempotencyKey: newIdempotencyKey() }),
  /** POST /staff/totp/enrol/start */
  totpEnrolStart: () => apiRequest<TotpEnrolment>("POST", "/staff/totp/enrol/start", { body: {} }),
  /** POST /staff/totp/enrol/confirm { code } → backup codes, shown once. */
  totpEnrolConfirm: (code: string) => apiRequest<{ backupCodes: string[] }>("POST", "/staff/totp/enrol/confirm", { body: { code } }),
};

import { ApiError } from "@/lib/admin/api";
/** Message for a failed auth call. Never reveals whether an account exists; "not connected" is stated plainly. */
export const authErrorText = (e: unknown, fallback = "That did not work. Try again."): string =>
  e instanceof ApiError
    ? (e.notConnected ? "This is not available yet. Nothing was changed."
      // A rejected code or password is a 401 here, not an ended session, so use the generic message.
      : e.status === 401 || e.code === "unauthenticated" ? fallback : e.message)
    : fallback;
