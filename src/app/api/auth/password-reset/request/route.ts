import type { NextRequest } from "next/server";
import { err, ok } from "@/lib/api";
import { extractClientIp } from "@/lib/rateLimit";
import { buildLocalizedPath } from "@/lib/seoLocales";
import { canonicalizeEmail, isBlockedDisposableEmail } from "@/lib/sicherheit/canonicalEmail";
import { hashDeviceFingerprint } from "@/lib/sicherheit/deviceFingerprint";
import { verifyLoginPow } from "@/lib/sicherheit/loginPow";
import { readBoundedJsonObject, resolveTrustedOrigin } from "@/lib/sicherheit/requestGuard";
import { MailService } from "@/services/mail/MailService";
import { AuthTokenService } from "@/services/sicherheit/AuthTokenService";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";
import { LoginBackoffService } from "@/services/sicherheit/LoginBackoffService";
import { TranslationService } from "@/services/TranslationService";

export async function POST(req: NextRequest): Promise<Response> {
  try {
    const body = await readBoundedJsonObject(req, 2048);
    if (!body) return err("Invalid request body.", 400);
    if (typeof body.honeypot === "string" && body.honeypot.trim()) {
      return ok({ sent: true });
    }

    const ip = extractClientIp(req);
    const deviceHash = hashDeviceFingerprint(typeof body.deviceFingerprint === "string" ? body.deviceFingerprint : undefined);
    const email = typeof body.email === "string" ? body.email : "";
    const canonical = canonicalizeEmail(email);
    const scopes = LoginBackoffService.buildScopes(ip, canonical, deviceHash);
    const pre = await LoginBackoffService.check(scopes);
    if (pre.locked) {
      return err(`Too many attempts. Retry in ${pre.retryAfterSeconds}s.`, 429, {
        "Retry-After": String(pre.retryAfterSeconds),
      });
    }

    const powOk = await verifyLoginPow(body.powTs, body.powNonce);
    if (!powOk || !canonical || isBlockedDisposableEmail(canonical)) {
      const st = await LoginBackoffService.recordFailure(LoginBackoffService.buildPrePowScopes(ip, deviceHash));
      if (st.locked) {
        return err(`Too many attempts. Retry in ${st.retryAfterSeconds}s.`, 429, {
          "Retry-After": String(st.retryAfterSeconds),
        });
      }
      return err("Verification failed.", 400);
    }

    await LoginBackoffService.recordFailure(scopes);
    const account = await CustomerAccountStore.findByCanonicalEmail(canonical);
    if (account && !account.gesperrtAm) {
      const locale = await TranslationService.GetUserLocale();
      const token = await AuthTokenService.createToken(account.id, "reset_password");
      const resetUrl = `${resolveTrustedOrigin(req)}${buildLocalizedPath("/reset-password", locale)}?token=${encodeURIComponent(token)}`;
      await MailService.sendPasswordResetEmail({ to: account.email, name: account.name, resetUrl });
    }

    return ok({ sent: true });
  } catch (error) {
    console.error("[POST /api/auth/password-reset/request]", error);
    return err("Failed to process reset request.");
  }
}
