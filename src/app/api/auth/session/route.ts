import { err, ok } from "@/lib/api";
import { extractClientIp } from "@/lib/rateLimit";
import { readBoundedJsonObject } from "@/lib/sicherheit/requestGuard";
import { claimCheckoutSessionForUser } from "@/services/billing/StripeWebhookService";
import { CustomerAuthService } from "@/services/sicherheit/CustomerAuthService";
import { SESSION_COOKIE_NAME, readCookie, verifySessionToken } from "@/services/sicherheit/SessionUserService";
import { Sitzungswachdienst } from "@/services/sicherheit/Sitzungswachdienst";
import { sessionCookieOptions } from "@/services/sicherheit/sessionCookie";

export async function POST(req: Request): Promise<Response> {
  try {
    const body = await readBoundedJsonObject(req, 4096);
    if (!body) return err("Invalid request body.", 400);

    const email = typeof body.email === "string" ? body.email : "";
    const password = typeof body.password === "string" ? body.password : "";
    const totpCode = typeof body.totpCode === "string" ? body.totpCode : undefined;
    const honeypot = typeof body.honeypot === "string" ? body.honeypot : undefined;
    const deviceFingerprint = typeof body.deviceFingerprint === "string" ? body.deviceFingerprint : undefined;

    const result = await CustomerAuthService.unifiedLogin({
      email,
      password,
      totpCode,
      powTs: body.powTs,
      powNonce: body.powNonce,
      honeypot,
      deviceFingerprint,
      userAgent: req.headers.get("user-agent") ?? "",
      ip: extractClientIp(req),
    });

    if (result.status === "totp_required") {
      return ok({ status: "totp_required" });
    }
    if (result.status === "locked") {
      return err(`Too many attempts. Retry in ${result.retryAfterSeconds}s.`, 429, {
        "Retry-After": String(result.retryAfterSeconds),
      });
    }
    if (result.status === "banned") {
      return err(result.reason, 403);
    }
    if (result.status !== "ok") {
      return err("Invalid credentials or verification.", 401);
    }

    try {
      await claimCheckoutSessionForUser(body.checkoutSessionId, result.userId);
    } catch (claimErr) {
      console.error("[POST /api/auth/session] Checkout claim failed:", claimErr);
    }

    const res = ok({ status: "ok", name: result.name, userId: result.userId });
    res.cookies.set(SESSION_COOKIE_NAME, result.token, sessionCookieOptions(result.expiresAt));
    return res;
  } catch (error) {
    console.error("[POST /api/auth/session]", error);
    return err("Authentication failed.");
  }
}

export async function DELETE(req: Request): Promise<Response> {
  try {
    const token = verifySessionToken(readCookie(req, SESSION_COOKIE_NAME));
    if (token) {
      await Sitzungswachdienst.widerrufeSitzung(token.sessionId);
    }
    const res = ok({ signedOut: true });
    res.cookies.set(SESSION_COOKIE_NAME, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
    return res;
  } catch (error) {
    console.error("[DELETE /api/auth/session]", error);
    return err("Sign-out failed.");
  }
}
