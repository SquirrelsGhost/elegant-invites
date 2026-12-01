import type { NextRequest } from "next/server";
import { err, ok } from "@/lib/api";
import { isRateLimited } from "@/lib/rateLimit";
import { buildLocalizedPath } from "@/lib/seoLocales";
import { resolveTrustedOrigin } from "@/lib/sicherheit/requestGuard";
import { MailService } from "@/services/mail/MailService";
import { AuthTokenService } from "@/services/sicherheit/AuthTokenService";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";
import { getSessionUser } from "@/services/sicherheit/SessionUserService";
import { TranslationService } from "@/services/TranslationService";

export async function POST(req: NextRequest): Promise<Response> {
  try {
    const user = await getSessionUser(req);
    if (!user || user.banned) return err("Authentication required.", 401);

    if (isRateLimited(`resend-verify:${user.id}`, 3, 10 * 60_000)) {
      return err("Please wait a few minutes before requesting another verification link.", 429, {
        "Retry-After": "600",
      });
    }

    const account = await CustomerAccountStore.findById(user.id);
    if (!account) return err("Verification is only available for customer accounts.", 400);
    if (account.emailVerifiedAt) return ok({ sent: true, alreadyVerified: true });

    const locale = await TranslationService.GetUserLocale();
    const { token, code } = await AuthTokenService.createVerificationPair(account.id);
    const verifyUrl = `${resolveTrustedOrigin(req)}${buildLocalizedPath("/verify-email", locale)}?token=${encodeURIComponent(token)}`;
    const sent = await MailService.sendVerificationEmail({ to: account.email, name: account.name, verifyUrl, code });
    return ok({ sent, alreadyVerified: false });
  } catch (error) {
    console.error("[POST /api/auth/resend-verification]", error);
    return err("Failed to send verification email.");
  }
}
