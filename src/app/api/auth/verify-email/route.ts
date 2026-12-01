import { err, ok } from "@/lib/api";
import { extractClientIp, isRateLimited } from "@/lib/rateLimit";
import { readBoundedJsonObject } from "@/lib/sicherheit/requestGuard";
import { AuthTokenService } from "@/services/sicherheit/AuthTokenService";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";
import { getSessionUser } from "@/services/sicherheit/SessionUserService";

export async function POST(req: Request): Promise<Response> {
  try {
    const body = await readBoundedJsonObject(req, 2048);
    const code = typeof body?.code === "string" ? body.code.trim() : "";

    if (code.length > 0) {
      const user = await getSessionUser(req);
      if (!user || user.banned) return err("Authentication required.", 401);

      const ip = extractClientIp(req);
      if (isRateLimited(`verify-otp-user:${user.id}`, 6, 10 * 60_000) || isRateLimited(`verify-otp-ip:${ip}`, 18, 10 * 60_000)) {
        return err("Too many verification attempts. Please wait a few minutes.", 429, { "Retry-After": "600" });
      }

      const valid = await AuthTokenService.consumeVerificationCode(user.id, code);
      if (!valid) return err("Invalid or expired verification code.", 400);

      const marked = await CustomerAccountStore.markEmailVerified(user.id);
      if (!marked) return err("Account not found.", 404);
      return ok({ verified: true });
    }

    const token = typeof body?.token === "string" ? body.token.trim() : "";
    if (!token) return err("Missing verification token.", 400);

    const userId = await AuthTokenService.consumeToken(token, "verify_email");
    if (!userId) return err("Verification link is invalid or has expired.", 400);

    const marked = await CustomerAccountStore.markEmailVerified(userId);
    if (!marked) return err("Account not found.", 404);
    return ok({ verified: true });
  } catch (error) {
    console.error("[POST /api/auth/verify-email]", error);
    return err("Verification failed.");
  }
}
