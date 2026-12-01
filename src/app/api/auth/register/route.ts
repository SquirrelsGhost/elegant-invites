import type { NextRequest } from "next/server";
import { err, ok } from "@/lib/api";
import { extractClientIp } from "@/lib/rateLimit";
import { buildLocalizedPath } from "@/lib/seoLocales";
import { readBoundedJsonObject, resolveTrustedOrigin } from "@/lib/sicherheit/requestGuard";
import { MailService } from "@/services/mail/MailService";
import { claimCheckoutSessionForUser } from "@/services/billing/StripeWebhookService";
import { AuthTokenService } from "@/services/sicherheit/AuthTokenService";
import { CustomerAuthService } from "@/services/sicherheit/CustomerAuthService";
import { SESSION_COOKIE_NAME } from "@/services/sicherheit/SessionUserService";
import { sessionCookieOptions } from "@/services/sicherheit/sessionCookie";
import { TranslationService } from "@/services/TranslationService";

export async function POST(req: NextRequest): Promise<Response> {
  try {
    const body = await readBoundedJsonObject(req, 4096);
    if (!body) return err("Invalid request body.", 400);

    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const result = await CustomerAuthService.register({
      name: typeof body.name === "string" ? body.name : undefined,
      email,
      password: typeof body.password === "string" ? body.password : "",
      powTs: body.powTs,
      powNonce: body.powNonce,
      honeypot: typeof body.honeypot === "string" ? body.honeypot : undefined,
      deviceFingerprint: typeof body.deviceFingerprint === "string" ? body.deviceFingerprint : undefined,
      userAgent: req.headers.get("user-agent") ?? "",
      ip: extractClientIp(req),
    });

    if (result.status === "locked") {
      return err(`Too many attempts. Retry in ${result.retryAfterSeconds}s.`, 429, {
        "Retry-After": String(result.retryAfterSeconds),
      });
    }
    if (result.status === "disposable_email") return err("Disposable email addresses are not accepted.", 400);
    if (result.status === "weak_password") return err(result.errorEn, 400);
    if (result.status === "email_taken") return err("An account with this email already exists.", 409);
    if (result.status !== "ok") return err("Registration failed.", 400);

    try {
      await claimCheckoutSessionForUser(body.checkoutSessionId, result.userId);
    } catch (claimErr) {
      console.error("[POST /api/auth/register] Checkout claim failed:", claimErr);
    }

    try {
      const locale = await TranslationService.GetUserLocale();
      const { token, code } = await AuthTokenService.createVerificationPair(result.userId);
      const verifyUrl = `${resolveTrustedOrigin(req)}${buildLocalizedPath("/verify-email", locale)}?token=${encodeURIComponent(token)}`;
      await MailService.sendVerificationEmail({ to: email, name: result.name, verifyUrl, code });
    } catch (mailError) {
      console.error("[POST /api/auth/register] Verification mail failed:", mailError);
    }

    const res = ok({ status: "ok", name: result.name, userId: result.userId }, 201);
    res.cookies.set(SESSION_COOKIE_NAME, result.token, sessionCookieOptions(result.expiresAt));
    return res;
  } catch (error) {
    console.error("[POST /api/auth/register]", error);
    return err("Registration failed.");
  }
}
