import { createHash, randomBytes } from "node:crypto";
import { getSitzungsspeicher, type SessionRecord } from "@/services/sicherheit/Sitzungsspeicher";

export type { SessionRecord } from "@/services/sicherheit/Sitzungsspeicher";

export interface WatchdogContext {
  userAgent?: string;
  deviceHash?: string;
}

export interface WatchdogResult {
  gueltig: boolean;
  neuesTokenId?: string;
  wiederverwendungErkannt?: boolean;
}

const ROTATION_INTERVAL_MS = 15 * 60 * 1000;
const GRACE_PERIOD_MS = 60 * 1000;
const ADMIN_MAX_IDLE_MS = 2 * 60 * 60 * 1000;
const CUSTOMER_MAX_IDLE_MS = 14 * 24 * 60 * 60 * 1000;
export const DEFAULT_SESSION_TTL_MS = 4 * 60 * 60 * 1000;
export const CUSTOMER_SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export function hashUserAgent(userAgent = ""): string {
  return createHash("sha256").update(userAgent.trim(), "utf8").digest("hex").slice(0, 32);
}

export class Sitzungswachdienst {
  static async erstelleSitzung(
    userId: string,
    userAgent = "",
    options?: { deviceHash?: string; ttlMs?: number },
  ): Promise<SessionRecord> {
    const now = Date.now();
    const record: SessionRecord = {
      sessionId: randomBytes(16).toString("hex"),
      userId,
      userAgentHash: hashUserAgent(userAgent),
      deviceHash: options?.deviceHash || undefined,
      currentTokenId: randomBytes(16).toString("hex"),
      rotatedAt: now,
      expiresAt: now + (options?.ttlMs ?? DEFAULT_SESSION_TTL_MS),
      revoked: false,
    };
    await getSitzungsspeicher().speichere(record);
    return record;
  }

  static async widerrufeSitzung(sessionId: string): Promise<void> {
    await getSitzungsspeicher().widerrufe(sessionId);
  }

  static async widerrufeAlleSitzungenFuerNutzer(userId: string): Promise<void> {
    await getSitzungsspeicher().widerrufeNutzer(userId);
  }

  static async widerrufeAndereNutzerSitzungen(userId: string, keepSessionId: string): Promise<void> {
    await getSitzungsspeicher().widerrufeAndereNutzerSitzungen(userId, keepSessionId);
  }

  static async zaehleAktiveNutzerSitzungen(userId: string): Promise<number> {
    return getSitzungsspeicher().zaehleAktiveNutzerSitzungen(userId);
  }

  static async pruefeUndAktualisiere(
    sessionId: string,
    tokenId: string,
    ctx: WatchdogContext = {},
  ): Promise<WatchdogResult> {
    const store = getSitzungsspeicher();
    const record = await store.lade(sessionId);
    if (!record || record.revoked) {
      return { gueltig: false };
    }

    const now = Date.now();
    const maxIdle = record.userId === "cockpit-admin" ? ADMIN_MAX_IDLE_MS : CUSTOMER_MAX_IDLE_MS;
    if (now >= record.expiresAt || now - record.rotatedAt > maxIdle) {
      await store.widerrufe(sessionId);
      return { gueltig: false };
    }

    if (record.userAgentHash !== hashUserAgent(ctx.userAgent ?? "")) {
      return { gueltig: false };
    }

    if (record.deviceHash && ctx.deviceHash && record.deviceHash !== ctx.deviceHash) {
      await Sitzungswachdienst.widerrufeAlleSitzungenFuerNutzer(record.userId);
      return { gueltig: false, wiederverwendungErkannt: true };
    }

    if (tokenId === record.currentTokenId) {
      if (now - record.rotatedAt < ROTATION_INTERVAL_MS) return { gueltig: true };
      const nextTokenId = randomBytes(16).toString("hex");
      if (await store.rotiere(sessionId, tokenId, nextTokenId, now)) {
        return { gueltig: true, neuesTokenId: nextTokenId };
      }
      return Sitzungswachdienst.pruefeUndAktualisiere(sessionId, tokenId, ctx);
    }

    if (record.previousTokenId && tokenId === record.previousTokenId) {
      if (now - record.rotatedAt <= GRACE_PERIOD_MS) {
        return { gueltig: true, neuesTokenId: record.currentTokenId };
      }
    }

    await Sitzungswachdienst.widerrufeAlleSitzungenFuerNutzer(record.userId);
    return { gueltig: false, wiederverwendungErkannt: true };
  }
}
