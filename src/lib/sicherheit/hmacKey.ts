import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const DEV_FALLBACK_SECRET = "dev-only-elegant-invites-hmac-secret-change-in-production-64chars!!";
const MIN_PROD_SECRET_LENGTH = 32;
const CTE_KEY = randomBytes(32);

export function isStrictRuntime(): boolean {
  return process.env.NODE_ENV === "production" || process.env.VERCEL === "1";
}

export function getMasterHmacSecret(): string | null {
  const secret = process.env.SESSION_HMAC_SECRET?.trim();
  if (secret) {
    if (
      isStrictRuntime() &&
      (secret.length < MIN_PROD_SECRET_LENGTH ||
        secret === DEV_FALLBACK_SECRET ||
        new Set(secret).size < 10)
    ) {
      return null;
    }
    return secret;
  }
  return isStrictRuntime() ? null : DEV_FALLBACK_SECRET;
}

export function deriveHmacKey(purpose: "session" | "ip-salt"): Buffer | null {
  const master = getMasterHmacSecret();
  if (!master) return null;
  return createHmac("sha256", master).update(`elegant-invites:v1:${purpose}`, "utf8").digest();
}

export function constantTimeEqualText(a: string, b: string): boolean {
  const digestA = createHmac("sha256", CTE_KEY).update(a, "utf8").digest();
  const digestB = createHmac("sha256", CTE_KEY).update(b, "utf8").digest();
  const digestsMatch = timingSafeEqual(digestA, digestB);
  return digestsMatch && a.length === b.length;
}
