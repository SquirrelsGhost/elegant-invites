import { randomBytes } from "node:crypto";
import { canonicalizeEmail, isBlockedDisposableEmail } from "@/lib/sicherheit/canonicalEmail";
import { hashDeviceFingerprint } from "@/lib/sicherheit/deviceFingerprint";
import { verifyLoginPow } from "@/lib/sicherheit/loginPow";
import { verifyTotpCode } from "@/lib/sicherheit/totp";
import { getCockpitAdminConfig, sameText, verifyCockpitPassword } from "@/services/sicherheit/CockpitAdminKonto";
import { LoginBackoffService } from "@/services/sicherheit/LoginBackoffService";
import { signSessionToken } from "@/services/sicherheit/SessionUserService";
import { DEFAULT_SESSION_TTL_MS, Sitzungswachdienst } from "@/services/sicherheit/Sitzungswachdienst";

const DECOY_HASH = `scrypt:${randomBytes(16).toString("hex")}:${randomBytes(64).toString("hex")}`;

export interface CockpitLoginAttempt {
  email: string;
  password: string;
  totpCode?: string;
  powTs: unknown;
  powNonce: unknown;
  honeypot?: string;
  deviceFingerprint?: string;
  userAgent: string;
  ip: string;
}

export type CockpitLoginResult =
  | { status: "ok"; token: string; expiresAt: number; name: string }
  | { status: "invalid" }
  | { status: "totp_required" }
  | { status: "locked"; retryAfterSeconds: number }
  | { status: "not_configured" };

export class CockpitAuthService {
  static async login(attempt: CockpitLoginAttempt): Promise<CockpitLoginResult> {
    const admin = getCockpitAdminConfig();
    if (!admin || admin.totpInvalid || (process.env.COCKPIT_REQUIRE_TOTP === "1" && !admin.totpSecret)) {
      return { status: "not_configured" };
    }

    if (attempt.honeypot && attempt.honeypot.trim() !== "") {
      return { status: "invalid" };
    }

    const canonical = canonicalizeEmail(attempt.email);
    const deviceHash = hashDeviceFingerprint(attempt.deviceFingerprint);
    const prePowScopes = LoginBackoffService.buildPrePowScopes(attempt.ip, deviceHash);
    const scopes = LoginBackoffService.buildScopes(attempt.ip, canonical, deviceHash);

    const preCheck = await LoginBackoffService.check(scopes);
    if (preCheck.locked) {
      return { status: "locked", retryAfterSeconds: preCheck.retryAfterSeconds };
    }

    const powOk = await verifyLoginPow(attempt.powTs, attempt.powNonce);
    if (!canonical || isBlockedDisposableEmail(canonical) || !powOk) {
      const state = await LoginBackoffService.recordFailure(prePowScopes);
      if (state.locked) return { status: "locked", retryAfterSeconds: state.retryAfterSeconds };
      return { status: "invalid" };
    }

    let emailOk = false;
    for (const candidate of admin.emails) {
      if (sameText(canonical, candidate)) emailOk = true;
    }
    const passwordOk = await verifyCockpitPassword(attempt.password, emailOk ? admin.passwordHash : DECOY_HASH);

    if (!emailOk || !passwordOk) {
      const state = await LoginBackoffService.recordFailure(scopes);
      if (state.locked) return { status: "locked", retryAfterSeconds: state.retryAfterSeconds };
      return { status: "invalid" };
    }

    if (admin.totpSecret) {
      if (!attempt.totpCode?.trim()) return { status: "totp_required" };
      if (!(await verifyTotpCode(admin.totpSecret, attempt.totpCode))) {
        const state = await LoginBackoffService.recordFailure(scopes);
        if (state.locked) return { status: "locked", retryAfterSeconds: state.retryAfterSeconds };
        return { status: "invalid" };
      }
    }

    await LoginBackoffService.clear(scopes);

    if (process.env.COCKPIT_SINGLE_SESSION === "1") {
      await Sitzungswachdienst.widerrufeAlleSitzungenFuerNutzer(admin.id);
    }

    const session = await Sitzungswachdienst.erstelleSitzung(admin.id, attempt.userAgent, {
      deviceHash,
      ttlMs: DEFAULT_SESSION_TTL_MS,
    });
    const token = signSessionToken({
      id: admin.id,
      version: admin.sitzungsVersion,
      sessionId: session.sessionId,
      tokenId: session.currentTokenId,
      exp: session.expiresAt,
    });
    return { status: "ok", token, expiresAt: session.expiresAt, name: admin.name };
  }
}
