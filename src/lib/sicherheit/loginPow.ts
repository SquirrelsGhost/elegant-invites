import { createHash } from "node:crypto";
import type { Pool } from "pg";
import { getPool } from "@/db";

export const LOGIN_POW_PREFIX = "000";
export const LOGIN_POW_SALT = "ei-pow-v1";

const MAX_AGE_MS = 5 * 60 * 1000;
const CLOCK_SKEW_MS = 30 * 1000;
const MAX_USED_ENTRIES = 50_000;

const KEY = Symbol.for("elegant-invites.loginPow.used");
const holder = globalThis as typeof globalThis & { [KEY]?: Map<string, number> };
const used: Map<string, number> = (holder[KEY] ??= new Map());

let powTableReady: Promise<void> | null = null;
let powCleanupCounter = 0;

function ensurePowTable(pool: Pool): Promise<void> {
  powTableReady ??= pool
    .query(
      `CREATE TABLE IF NOT EXISTS ei_pow_used (
        replay_key TEXT PRIMARY KEY,
        expires_at TIMESTAMPTZ NOT NULL
      );`,
    )
    .then(() => undefined)
    .catch((err) => {
      powTableReady = null;
      throw err;
    });
  return powTableReady;
}

function parseStrictNonNegativeInt(raw: number | string): number | null {
  if (typeof raw === "number") {
    return Number.isSafeInteger(raw) && raw >= 0 ? raw : null;
  }
  if (!/^\d{1,16}$/.test(raw)) return null;
  const parsed = Number(raw);
  return Number.isSafeInteger(parsed) && parsed >= 0 ? parsed : null;
}

export async function verifyLoginPow(powTs: unknown, powNonce: unknown, now = Date.now()): Promise<boolean> {
  if (
    (typeof powTs !== "number" && typeof powTs !== "string") ||
    (typeof powNonce !== "number" && typeof powNonce !== "string")
  ) {
    return false;
  }

  const ts = parseStrictNonNegativeInt(powTs);
  const nonce = parseStrictNonNegativeInt(powNonce);
  if (ts === null || nonce === null) return false;

  const age = now - ts;
  if (age < -CLOCK_SKEW_MS || age > MAX_AGE_MS) return false;

  const digest = createHash("sha256").update(`${LOGIN_POW_SALT}:${ts}:${nonce}`, "utf8").digest("hex");
  if (!digest.startsWith(LOGIN_POW_PREFIX)) return false;

  const replayKey = `${ts}:${nonce}`;
  const expiresAtMs = Math.max(now, ts) + MAX_AGE_MS + CLOCK_SKEW_MS;
  const pool = getPool();

  if (pool) {
    await ensurePowTable(pool);
    powCleanupCounter = (powCleanupCounter + 1) % 100;
    if (powCleanupCounter === 0) {
      await pool.query(`DELETE FROM ei_pow_used WHERE expires_at <= now()`).catch(() => undefined);
    }
    const res = await pool.query(
      `INSERT INTO ei_pow_used (replay_key, expires_at)
       VALUES ($1, to_timestamp($2 / 1000.0))
       ON CONFLICT (replay_key) DO NOTHING`,
      [replayKey, expiresAtMs],
    );
    return (res.rowCount ?? 0) > 0;
  }

  for (const [k, exp] of used) {
    if (exp <= now) used.delete(k);
    else if (used.size < MAX_USED_ENTRIES) break;
  }
  if (used.has(replayKey) || used.size >= MAX_USED_ENTRIES) return false;
  used.set(replayKey, expiresAtMs);
  return true;
}
