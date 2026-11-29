import { isIP } from "node:net";

interface Bucket {
  count: number;
  resetAt: number;
}

const MAX_BUCKETS = 10_000;
const KEY = Symbol.for("elegant-invites.rateLimit.buckets");
const holder = globalThis as typeof globalThis & { [KEY]?: Map<string, Bucket> };
const buckets: Map<string, Bucket> = (holder[KEY] ??= new Map());

function validIp(raw: string | undefined | null): string | null {
  if (!raw) return null;
  let trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("[")) {
    const closeIdx = trimmed.indexOf("]");
    if (closeIdx === -1) return null;
    trimmed = trimmed.slice(1, closeIdx);
  }
  const zoneIdx = trimmed.indexOf("%");
  if (zoneIdx !== -1) trimmed = trimmed.slice(0, zoneIdx);
  return isIP(trimmed) !== 0 ? trimmed.toLowerCase() : null;
}

export function extractClientIp(req: Request): string {
  if (process.env.VERCEL === "1") {
    const vercelIp = validIp(req.headers.get("x-vercel-forwarded-for")?.split(",")[0]);
    if (vercelIp) return vercelIp;
    const realIp = validIp(req.headers.get("x-real-ip"));
    return realIp ?? "unknown";
  }

  const cfIp = validIp(req.headers.get("cf-connecting-ip"));
  if (cfIp) return cfIp;

  const realIp = validIp(req.headers.get("x-real-ip"));
  if (realIp) return realIp;

  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const parts = xff.split(",");
    for (let i = parts.length - 1; i >= 0; i--) {
      const candidate = validIp(parts[i]);
      if (candidate) return candidate;
    }
  }
  return "unknown";
}

export function isRateLimited(scope: string, maxRequests: number, windowMs: number, now = Date.now()): boolean {
  const current = buckets.get(scope);
  if (current && current.resetAt > now) {
    current.count += 1;
    return current.count > maxRequests;
  }

  if (!current && buckets.size >= MAX_BUCKETS) {
    for (const [k, v] of buckets) {
      if (v.resetAt <= now) buckets.delete(k);
    }
    if (buckets.size >= MAX_BUCKETS) {
      const oldest = buckets.keys().next().value;
      if (oldest !== undefined) buckets.delete(oldest);
    }
  }

  buckets.set(scope, { count: 1, resetAt: now + windowMs });
  return false;
}
