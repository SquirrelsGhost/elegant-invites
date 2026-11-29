import { err, ok } from "@/lib/api";
import { readBoundedJsonObject } from "@/lib/sicherheit/requestGuard";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";
import { hashPasswordScrypt, validatePasswordStrength, verifyPasswordScrypt } from "@/services/sicherheit/PasswordHashService";
import { SESSION_COOKIE_NAME, getSessionUser, signSessionToken } from "@/services/sicherheit/SessionUserService";
import { CUSTOMER_SESSION_TTL_MS, Sitzungswachdienst } from "@/services/sicherheit/Sitzungswachdienst";
import { sessionCookieOptions } from "@/services/sicherheit/sessionCookie";

export async function POST(req: Request): Promise<Response> {
  try {
    const user = await getSessionUser(req);
    if (!user || user.banned) return err("Authentication required.", 401);

    const account = await CustomerAccountStore.findById(user.id);
    if (!account) return err("Password changes for owner cockpit are managed via environment configuration.", 400);

    const body = await readBoundedJsonObject(req, 2048);
    if (!body) return err("Invalid request body.", 400);

    const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
    const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";

    if (!(await verifyPasswordScrypt(currentPassword, account.passwordHash))) {
      return err("Current password is incorrect.", 401);
    }

    const strength = validatePasswordStrength(newPassword);
    if (!strength.ok) return err(strength.errorEn, 400);

    const nextHash = await hashPasswordScrypt(newPassword);
    const nextVersion = await CustomerAccountStore.updatePasswordAndBumpVersion(account.id, nextHash);
    if (!nextVersion) return err("Failed to update password.");

    await Sitzungswachdienst.widerrufeAlleSitzungenFuerNutzer(account.id);
    const freshSession = await Sitzungswachdienst.erstelleSitzung(account.id, req.headers.get("user-agent") ?? "", {
      ttlMs: CUSTOMER_SESSION_TTL_MS,
    });
    const token = signSessionToken({
      id: account.id,
      version: nextVersion,
      sessionId: freshSession.sessionId,
      tokenId: freshSession.currentTokenId,
      exp: freshSession.expiresAt,
    });

    const res = ok({ changed: true });
    res.cookies.set(SESSION_COOKIE_NAME, token, sessionCookieOptions(freshSession.expiresAt));
    return res;
  } catch (error) {
    console.error("[POST /api/auth/change-password]", error);
    return err("Failed to change password.");
  }
}
