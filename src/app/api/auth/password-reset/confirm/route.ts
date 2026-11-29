import { err, ok } from "@/lib/api";
import { readBoundedJsonObject } from "@/lib/sicherheit/requestGuard";
import { AuthTokenService } from "@/services/sicherheit/AuthTokenService";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";
import { hashPasswordScrypt, validatePasswordStrength } from "@/services/sicherheit/PasswordHashService";
import { Sitzungswachdienst } from "@/services/sicherheit/Sitzungswachdienst";

export async function POST(req: Request): Promise<Response> {
  try {
    const body = await readBoundedJsonObject(req, 2048);
    if (!body) return err("Invalid request body.", 400);

    const token = typeof body.token === "string" ? body.token.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";
    if (!token) return err("Reset token is required.", 400);

    const strength = validatePasswordStrength(password);
    if (!strength.ok) return err(strength.errorEn, 400);

    const userId = await AuthTokenService.consumeToken(token, "reset_password");
    if (!userId) return err("Reset link is invalid or has expired.", 400);

    const nextHash = await hashPasswordScrypt(password);
    const nextVersion = await CustomerAccountStore.updatePasswordAndBumpVersion(userId, nextHash);
    if (!nextVersion) return err("Account not found.", 404);

    await Sitzungswachdienst.widerrufeAlleSitzungenFuerNutzer(userId);
    return ok({ reset: true });
  } catch (error) {
    console.error("[POST /api/auth/password-reset/confirm]", error);
    return err("Failed to reset password.");
  }
}
