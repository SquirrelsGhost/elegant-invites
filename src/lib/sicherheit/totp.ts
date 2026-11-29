import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { Pool } from "pg";
import { getPool } from "@/db";

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const STEP_SECONDS = 30;
const DIGITS = 6;
const USED_TOTP_MAX = 2_000;

const KEY = Symbol.for("elegant-invites.totp.used");
const holder = globalThis as typeof globalThis & { [KEY]?: Map<string, number> };
const usedCodes: Map<string, number> = (holder[KEY] ??= new Map());

let totpTableReady: Promise<void> | null = null;

function ensureTotpTable(pool: Pool): Promise<void> {
  totpTableReady ??= pool
    .query(
      `CREATE TABLE IF NOT EXISTS ei_totp_used (
        replay_key TEXT PRIMARY KEY,
        expires_at TIMESTAMPTZ NOT NULL
      );`,
    )
    .then(() => undefined)
    .catch((err) => {
      totpTableReady = null;
      throw err;
    });
  return totpTableReady;
}

export function encodeBase32(bytes: Buffer): string {
  let bits = 0;
  let value = 0;
  let out = "";
  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    out += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }
  return out;
}

export function decodeBase32(secret: string): Buffer | null {
  const clean = secret.toUpperCase().replace(/[\s=-]+/g, "");
  if (clean.length < 16) return null;
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (const ch of clean) {
    const idx = BASE32_ALPHABET.indexOf(ch);
    if (idx === -1) return null;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return Buffer.from(out);
}

export function generateTotpSecretBase32(): string {
  return encodeBase32(randomBytes(20));
}

function hotpForCounter(key: Buffer, counter: number): string {
  const buf = Buffer.alloc(8);
  buf.writeBigUInt64BE(BigInt(counter));
  const hmac = createHmac("sha1", key).update(buf).digest();
  const offset = (hmac[hmac.length - 1] ?? 0) & 0x0f;
  const binary =
    (((hmac[offset] ?? 0) & 0x7f) << 24) |
    (((hmac[offset + 1] ?? 0) & 0xff) << 16) |
    (((hmac[offset + 2] ?? 0) & 0xff) << 8) |
    ((hmac[offset + 3] ?? 0) & 0xff);
  return String(binary % 10 ** DIGITS).padStart(DIGITS, "0");
}

export async function verifyTotpCode(
  secretBase32: string,
  rawCode: string,
  nowMs = Date.now(),
): Promise<boolean> {
  if (typeof secretBase32 !== "string" || typeof rawCode !== "string") return false;
  const code = rawCode.replace(/\s+/g, "");
  if (!/^\d{6}$/.test(code)) return false;
  const key = decodeBase32(secretBase32);
  if (!key) return false;

  const baseStep = Math.floor(nowMs / 1000 / STEP_SECONDS);
  const secretId = createHash("sha256").update(key).digest("hex").slice(0, 16);

  let matchedStep: number | null = null;
  for (const delta of [0, -1, 1]) {
    const step = baseStep + delta;
    const expected = Buffer.from(hotpForCounter(key, step), "utf8");
    const actual = Buffer.from(code, "utf8");
    if (expected.length === actual.length && timingSafeEqual(expected, actual)) {
      matchedStep = step;
      break;
    }
  }
  if (matchedStep === null) return false;

  const replayKey = `${secretId}:${matchedStep}`;
  const expiresAtMs = nowMs + 3 * STEP_SECONDS * 1000;
  const pool = getPool();

  if (pool) {
    await ensureTotpTable(pool);
    await pool.query(`DELETE FROM ei_totp_used WHERE expires_at <= now()`).catch(() => undefined);
    const res = await pool.query(
      `INSERT INTO ei_totp_used (replay_key, expires_at)
       VALUES ($1, to_timestamp($2 / 1000.0))
       ON CONFLICT (replay_key) DO NOTHING`,
      [replayKey, expiresAtMs],
    );
    return (res.rowCount ?? 0) > 0;
  }

  for (const [k, exp] of usedCodes) {
    if (exp <= nowMs) usedCodes.delete(k);
  }
  if (usedCodes.has(replayKey) || usedCodes.size >= USED_TOTP_MAX) return false;
  usedCodes.set(replayKey, expiresAtMs);
  return true;
}
