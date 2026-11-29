import { randomBytes } from "node:crypto";
import { canonicalizeEmail, isBlockedDisposableEmail } from "@/lib/sicherheit/canonicalEmail";
import { hashDeviceFingerprint } from "@/lib/sicherheit/deviceFingerprint";
import { verifyLoginPow } from "@/lib/sicherheit/loginPow";
import { EventPassStore } from "@/services/billing/EventPassStore";
import { getCockpitAdminConfig, sameText } from "@/services/sicherheit/CockpitAdminKonto";
import { CockpitAuthService, type CockpitLoginAttempt } from "@/services/sicherheit/CockpitAuthService";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";
import { LoginBackoffService } from "@/services/sicherheit/LoginBackoffService";
import { hashPasswordScrypt, validatePasswordStrength, verifyPasswordScrypt } from "@/services/sicherheit/PasswordHashService";
import { signSessionToken } from "@/services/sicherheit/SessionUserService";
import { CUSTOMER_SESSION_TTL_MS, Sitzungswachdienst } from "@/services/sicherheit/Sitzungswachdienst";
import type { AuthLoginResult } from "@/types/auth.types";

const DECOY_HASH = `scrypt:${randomBytes(16).toString("hex")}:${randomBytes(64).toString("hex")}`;

export interface CustomerRegisterAttempt {
  name?: string;
  email: string;
  password: string;
  powTs: unknown;
  powNonce: unknown;
  honeypot?: string;
  deviceFingerprint?: string;
  userAgent: string;
  ip: string;
}

function sanitizeDisplayName(raw: string | undefined, email: string): string {
  const cleaned = (raw ?? "").replace(/[\u0000-\u001f\u007f<>]/g, "").trim().slice(0, 40);
  if (cleaned.length >= 2) return cleaned;
  const prefix = email.split("@")[0]?.replace(/[^a-zA-Z0-9._-]/g, "") || "Host";
  return prefix.slice(0, 24);
}

export class CustomerAuthService {
  static async unifiedLogin(attempt: CockpitLoginAttempt): Promise<AuthLoginResult> {
    const canonical = canonicalizeEmail(attempt.email);
    const admin = getCockpitAdminConfig();
    if (admin && canonical && admin.emails.some((candidate) => sameText(canonical, candidate))) {
      const adminRes = await CockpitAuthService.login(attempt);
      if (adminRes.status === "ok") return { ...adminRes, userId: admin.id };
      if (adminRes.status === "totp_required" || adminRes.status === "locked") return adminRes;
      return { status: "invalid" };
    }

    if (attempt.honeypot?.trim()) return { status: "invalid" };
    const deviceHash = hashDeviceFingerprint(attempt.deviceFingerprint);
    const prePowScopes = LoginBackoffService.buildPrePowScopes(attempt.ip, deviceHash);
    const scopes = LoginBackoffService.buildScopes(attempt.ip, canonical, deviceHash);
    const pre = await LoginBackoffService.check(scopes);
    if (pre.locked) return { status: "locked", retryAfterSeconds: pre.retryAfterSeconds };

    const powOk = await verifyLoginPow(attempt.powTs, attempt.powNonce);
    if (!canonical || isBlockedDisposableEmail(canonical) || !powOk) {
      const st = await LoginBackoffService.recordFailure(prePowScopes);
      return st.locked ? { status: "locked", retryAfterSeconds: st.retryAfterSeconds } : { status: "invalid" };
    }

    const account = await CustomerAccountStore.findByCanonicalEmail(canonical);
    const pwOk = await verifyPasswordScrypt(attempt.password, account ? account.passwordHash : DECOY_HASH);
    if (!account || !pwOk) {
      const st = await LoginBackoffService.recordFailure(scopes);
      return st.locked ? { status: "locked", retryAfterSeconds: st.retryAfterSeconds } : { status: "invalid" };
    }
    if (account.gesperrtAm) return { status: "banned", reason: account.banReason ?? "Account suspended." };

    await LoginBackoffService.clear(scopes);
    await EventPassStore.claimUnlinkedOrdersByEmail(account.id, canonical);
    const session = await Sitzungswachdienst.erstelleSitzung(account.id, attempt.userAgent, {
      deviceHash,
      ttlMs: CUSTOMER_SESSION_TTL_MS,
    });
    const token = signSessionToken({
      id: account.id,
      version: account.sitzungsVersion,
      sessionId: session.sessionId,
      tokenId: session.currentTokenId,
      exp: session.expiresAt,
    });
    return { status: "ok", token, expiresAt: session.expiresAt, name: account.name, userId: account.id };
  }

  static async register(attempt: CustomerRegisterAttempt): Promise<AuthLoginResult> {
    if (attempt.honeypot?.trim()) return { status: "invalid" };
    const canonical = canonicalizeEmail(attempt.email);
    const deviceHash = hashDeviceFingerprint(attempt.deviceFingerprint);
    const prePowScopes = LoginBackoffService.buildPrePowScopes(attempt.ip, deviceHash);
    const scopes = LoginBackoffService.buildScopes(attempt.ip, canonical, deviceHash);
    const pre = await LoginBackoffService.check(scopes);
    if (pre.locked) return { status: "locked", retryAfterSeconds: pre.retryAfterSeconds };

    if (!canonical || !(await verifyLoginPow(attempt.powTs, attempt.powNonce))) {
      const st = await LoginBackoffService.recordFailure(prePowScopes);
      return st.locked ? { status: "locked", retryAfterSeconds: st.retryAfterSeconds } : { status: "invalid" };
    }
    if (isBlockedDisposableEmail(canonical)) return { status: "disposable_email" };

    const strength = validatePasswordStrength(attempt.password);
    if (!strength.ok) return { status: "weak_password", errorEn: strength.errorEn, errorDe: strength.errorDe };

    const passwordHash = await hashPasswordScrypt(attempt.password);
    const admin = getCockpitAdminConfig();
    const existing = await CustomerAccountStore.findByCanonicalEmail(canonical);
    if (existing || admin?.emails.some((c) => sameText(canonical, c))) return { status: "email_taken" };

    const cleanEmail = attempt.email.trim().toLowerCase();
    let created;
    try {
      created = await CustomerAccountStore.create({
        name: sanitizeDisplayName(attempt.name, cleanEmail),
        email: cleanEmail,
        canonicalEmail: canonical,
        passwordHash,
      });
    } catch (error) {
      if ((error as { code?: string })?.code === "23505") return { status: "email_taken" };
      throw error;
    }

    await LoginBackoffService.clear(scopes);
    await EventPassStore.claimUnlinkedOrdersByEmail(created.id, canonical);
    const session = await Sitzungswachdienst.erstelleSitzung(created.id, attempt.userAgent, {
      deviceHash,
      ttlMs: CUSTOMER_SESSION_TTL_MS,
    });
    const token = signSessionToken({
      id: created.id,
      version: created.sitzungsVersion,
      sessionId: session.sessionId,
      tokenId: session.currentTokenId,
      exp: session.expiresAt,
    });
    return { status: "ok", token, expiresAt: session.expiresAt, name: created.name, userId: created.id };
  }
}
