import { err, ok } from "@/lib/api";
import { readBoundedJsonObject } from "@/lib/sicherheit/requestGuard";
import { AuthTokenService } from "@/services/sicherheit/AuthTokenService";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";

export async function POST(req: Request): Promise<Response> {
  try {
    const body = await readBoundedJsonObject(req, 2048);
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
