import { createHash } from "node:crypto";
import type { Pool } from "pg";
import { getPool } from "@/db";
import { ensureTableReady } from "@/db/ensureTableReady";

export type BackoffScopeKind = "ip" | "hw" | "ip_email" | "user";
export interface BackoffState { locked: boolean; retryAfterSeconds: number; failures: number }
interface AttemptEntry { failures: number; lockedUntil: number; updatedAt: number }

const DECAY_MS = 24 * 60 * 60 * 1000;
const MAX_MEM_ATTEMPTS = 10_000;
const KEY = Symbol.for("elegant-invites.loginBackoff.store");
const holder = globalThis as typeof globalThis & { [KEY]?: Map<string, AttemptEntry> };
const memAttempts: Map<string, AttemptEntry> = (holder[KEY] ??= new Map());

export function backoffDurationMs(failures: number, threshold = 3): number {
  const over = failures - threshold;
  if (over < 0) return 0;
  if (over === 0) return 60_000;
  if (over === 1) return 5 * 60_000;
  if (over === 2) return 15 * 60_000;
  if (over === 3) return 60 * 60_000;
  return 24 * 60 * 60_000;
}

function thresholdForKey(key: string): number {
  return key.startsWith("ip:") || key.startsWith("hw:") ? 6 : 3;
}

export function hashBackoffScope(kind: BackoffScopeKind, raw: string): string | null {
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed || trimmed === "unknown") return null;
  const digest = createHash("sha256").update(`ei-backoff:${kind}:${trimmed}`, "utf8").digest("hex").slice(0, 32);
  return `${kind}:${digest}`;
}

const BACKOFF_SCHEMA_SQL = `CREATE TABLE IF NOT EXISTS ei_login_backoff (scope_key TEXT PRIMARY KEY, failures INTEGER NOT NULL DEFAULT 0, locked_until TIMESTAMPTZ, updated_at TIMESTAMPTZ NOT NULL DEFAULT now());`;

let backoffTableReady: Promise<void> | null = null;
function ensureBackoffTable(pool: Pool): Promise<void> {
  backoffTableReady ??= ensureTableReady(pool, "ei_login_backoff", BACKOFF_SCHEMA_SQL).catch((err) => {
    backoffTableReady = null;
    throw err;
  });
  return backoffTableReady;
}

async function loadMaxStateDb(pool: Pool, keys: string[], now: number): Promise<BackoffState> {
  await ensureBackoffTable(pool);
  const { rows } = await pool.query<{ failures: number; locked_until: Date | null; updated_at: Date }>(
    `SELECT failures, locked_until, updated_at FROM ei_login_backoff WHERE scope_key = ANY($1::text[])`,
    [keys],
  );
  let maxRetry = 0;
  let maxFailures = 0;
  for (const r of rows) {
    if (now - r.updated_at.getTime() > DECAY_MS) continue;
    maxFailures = Math.max(maxFailures, r.failures);
    const until = r.locked_until ? r.locked_until.getTime() : 0;
    if (until > now) maxRetry = Math.max(maxRetry, Math.ceil((until - now) / 1000));
  }
  return { locked: maxRetry > 0, retryAfterSeconds: maxRetry, failures: maxFailures };
}

export class LoginBackoffService {
  static buildScopes(ip: string, canonicalEmail: string | null, deviceHash: string): string[] {
    const ipNorm = ip.trim() || "unknown";
    const ipPart = ipNorm === "unknown" ? "anon" : ipNorm;
    return [
      hashBackoffScope("ip", ipNorm),
      canonicalEmail ? hashBackoffScope("ip_email", `${ipPart}|${canonicalEmail}`) : null,
      deviceHash ? hashBackoffScope("hw", deviceHash) : null,
    ].filter((s): s is string => s !== null);
  }

  static buildPrePowScopes(ip: string, deviceHash: string): string[] {
    return [hashBackoffScope("ip", ip), deviceHash ? hashBackoffScope("hw", deviceHash) : null].filter((s): s is string => s !== null);
  }

  static buildUserScopes(ip: string, userId: string): string[] {
    return [hashBackoffScope("ip", ip), userId ? hashBackoffScope("user", userId) : null].filter((s): s is string => s !== null);
  }

  static async check(scopes: readonly string[], now = Date.now()): Promise<BackoffState> {
    if (scopes.length === 0) return { locked: false, retryAfterSeconds: 0, failures: 0 };
    const pool = getPool();
    if (pool) return loadMaxStateDb(pool, [...scopes], now);
    let maxRetry = 0;
    let maxFailures = 0;
    for (const key of scopes) {
      const entry = memAttempts.get(key);
      if (!entry || now - entry.updatedAt > DECAY_MS) continue;
      maxFailures = Math.max(maxFailures, entry.failures);
      if (entry.lockedUntil > now) maxRetry = Math.max(maxRetry, Math.ceil((entry.lockedUntil - now) / 1000));
    }
    return { locked: maxRetry > 0, retryAfterSeconds: maxRetry, failures: maxFailures };
  }

  static async recordFailure(scopes: readonly string[], now = Date.now()): Promise<BackoffState> {
    const pool = getPool();
    let maxRetry = 0;
    let maxFailures = 0;
    if (pool) {
      await ensureBackoffTable(pool);
      for (const key of scopes) {
        const { rows } = await pool.query<{ failures: number }>(
          `INSERT INTO ei_login_backoff (scope_key, failures, updated_at) VALUES ($1, 1, to_timestamp($2 / 1000.0)) ON CONFLICT (scope_key) DO UPDATE SET failures = CASE WHEN ei_login_backoff.updated_at < to_timestamp(($2 - $3) / 1000.0) THEN 1 ELSE ei_login_backoff.failures + 1 END, updated_at = to_timestamp($2 / 1000.0) RETURNING failures`,
          [key, now, DECAY_MS],
        );
        const failures = rows[0]?.failures ?? 1;
        const lockMs = backoffDurationMs(failures, thresholdForKey(key));
        if (lockMs > 0) {
          await pool.query(`UPDATE ei_login_backoff SET locked_until = to_timestamp($2 / 1000.0) WHERE scope_key = $1`, [key, now + lockMs]);
          maxRetry = Math.max(maxRetry, Math.ceil(lockMs / 1000));
        }
        maxFailures = Math.max(maxFailures, failures);
      }
      return { locked: maxRetry > 0, retryAfterSeconds: maxRetry, failures: maxFailures };
    }
    for (const key of scopes) {
      if (!memAttempts.has(key) && memAttempts.size >= MAX_MEM_ATTEMPTS) {
        for (const [k, v] of memAttempts) if (now - v.updatedAt > DECAY_MS && v.lockedUntil <= now) memAttempts.delete(k);
        if (memAttempts.size >= MAX_MEM_ATTEMPTS) { const oldest = memAttempts.keys().next().value; if (oldest !== undefined) memAttempts.delete(oldest); }
      }
      const prev = memAttempts.get(key);
      const failures = prev && now - prev.updatedAt <= DECAY_MS ? prev.failures + 1 : 1;
      const lockMs = backoffDurationMs(failures, thresholdForKey(key));
      memAttempts.set(key, { failures, lockedUntil: lockMs > 0 ? now + lockMs : 0, updatedAt: now });
      maxFailures = Math.max(maxFailures, failures);
      if (lockMs > 0) maxRetry = Math.max(maxRetry, Math.ceil(lockMs / 1000));
    }
    return { locked: maxRetry > 0, retryAfterSeconds: maxRetry, failures: maxFailures };
  }

  static async clear(scopes: readonly string[]): Promise<void> {
    const deletable = scopes.filter((k) => k.startsWith("ip_email:") || k.startsWith("user:"));
    if (deletable.length === 0) return;
    const pool = getPool();
    if (pool) { await ensureBackoffTable(pool); await pool.query(`DELETE FROM ei_login_backoff WHERE scope_key = ANY($1::text[])`, [deletable]); return; }
    for (const key of deletable) memAttempts.delete(key);
  }
}
