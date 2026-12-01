import { createHash, randomBytes, randomInt } from "node:crypto";
import type { Pool } from "pg";
import { getPool } from "@/db";
import { ensureTableReady } from "@/db/ensureTableReady";
import { readLocalDevVault, writeLocalDevVault } from "@/services/sicherheit/localDevJsonStore";

export type AuthTokenPurpose = "verify_email" | "reset_password";

const OTP_TTL_MS = 15 * 60 * 1000;
const TTL_MS: Record<AuthTokenPurpose, number> = {
  verify_email: 24 * 60 * 60 * 1000,
  reset_password: 30 * 60 * 1000,
};

const SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS ei_auth_tokens (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES ei_users(id) ON DELETE CASCADE,
    purpose TEXT NOT NULL CHECK (purpose IN ('verify_email', 'reset_password')),
    expires_at TIMESTAMPTZ NOT NULL,
    used_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS idx_ei_auth_tokens_user ON ei_auth_tokens (user_id, purpose);
`;

let tableReady: Promise<void> | null = null;
function ensureTokensTable(pool: Pool): Promise<void> {
  tableReady ??= ensureTableReady(pool, "ei_auth_tokens", SCHEMA_SQL).catch((e) => {
    tableReady = null;
    throw e;
  });
  return tableReady;
}

function hashToken(rawToken: string): string {
  return createHash("sha256").update(rawToken.trim(), "utf8").digest("hex");
}

export class AuthTokenService {
  static async createToken(userId: string, purpose: AuthTokenPurpose): Promise<string> {
    const rawToken = randomBytes(32).toString("base64url");
    const tokenHash = hashToken(rawToken);
    const nowMs = Date.now();
    const expiresAtIso = new Date(nowMs + TTL_MS[purpose]).toISOString();

    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      const nextTokens = { ...vault.authTokens };
      const nowIso = new Date(nowMs).toISOString();
      for (const [k, rec] of Object.entries(nextTokens)) {
        if (rec.userId === userId && rec.purpose === purpose && !rec.usedAt) {
          nextTokens[k] = { ...rec, usedAt: nowIso };
        }
      }
      nextTokens[tokenHash] = {
        tokenHash,
        userId,
        purpose,
        expiresAt: expiresAtIso,
        usedAt: null,
        createdAt: nowIso,
      };
      writeLocalDevVault({ ...vault, authTokens: nextTokens });
      return rawToken;
    }

    await ensureTokensTable(pool);
    await pool.query(
      `UPDATE ei_auth_tokens SET used_at = now() WHERE user_id = $1 AND purpose = $2 AND used_at IS NULL`,
      [userId, purpose],
    );
    await pool.query(
      `INSERT INTO ei_auth_tokens (token_hash, user_id, purpose, expires_at) VALUES ($1, $2, $3, $4::timestamptz)`,
      [tokenHash, userId, purpose, expiresAtIso],
    );
    return rawToken;
  }

  static async consumeToken(rawToken: string, purpose: AuthTokenPurpose): Promise<string | null> {
    const cleaned = rawToken.trim();
    if (cleaned.length < 20 || cleaned.length > 128) return null;
    const tokenHash = hashToken(cleaned);

    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      const rec = Object.hasOwn(vault.authTokens, tokenHash) ? vault.authTokens[tokenHash] : null;
      if (!rec || rec.purpose !== purpose || rec.usedAt !== null) return null;
      if (Date.parse(rec.expiresAt) <= Date.now()) return null;
      const nowIso = new Date().toISOString();
      const nextTokens = { ...vault.authTokens };
      for (const [k, item] of Object.entries(nextTokens)) {
        if (item.userId === rec.userId && item.purpose === purpose && !item.usedAt) {
          nextTokens[k] = { ...item, usedAt: nowIso };
        }
      }
      writeLocalDevVault({ ...vault, authTokens: nextTokens });
      return rec.userId;
    }

    await ensureTokensTable(pool);
    const { rows } = await pool.query<{ user_id: string }>(
      `UPDATE ei_auth_tokens SET used_at = now()
       WHERE token_hash = $1 AND purpose = $2 AND used_at IS NULL AND expires_at > now()
       RETURNING user_id`,
      [tokenHash, purpose],
    );
    const matchedUserId = rows[0]?.user_id ?? null;
    if (matchedUserId) {
      await pool.query(
        `UPDATE ei_auth_tokens SET used_at = now() WHERE user_id = $1 AND purpose = $2 AND used_at IS NULL`,
        [matchedUserId, purpose],
      );
    }
    return matchedUserId;
  }

  static async createVerificationPair(userId: string): Promise<{ token: string; code: string }> {
    const token = randomBytes(32).toString("base64url");
    const code = String(randomInt(100_000, 1_000_000));
    const linkHash = hashToken(token);
    const codeHash = hashToken(`otp:${userId}:${code}`);
    const nowMs = Date.now();
    const linkExpiresIso = new Date(nowMs + TTL_MS.verify_email).toISOString();
    const codeExpiresIso = new Date(nowMs + OTP_TTL_MS).toISOString();

    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      const nextTokens = { ...vault.authTokens };
      const nowIso = new Date(nowMs).toISOString();
      for (const [k, rec] of Object.entries(nextTokens)) {
        if (rec.userId === userId && rec.purpose === "verify_email" && !rec.usedAt) {
          nextTokens[k] = { ...rec, usedAt: nowIso };
        }
      }
      nextTokens[linkHash] = { tokenHash: linkHash, userId, purpose: "verify_email", expiresAt: linkExpiresIso, usedAt: null, createdAt: nowIso };
      nextTokens[codeHash] = { tokenHash: codeHash, userId, purpose: "verify_email", expiresAt: codeExpiresIso, usedAt: null, createdAt: nowIso };
      writeLocalDevVault({ ...vault, authTokens: nextTokens });
      return { token, code };
    }

    await ensureTokensTable(pool);
    await pool.query(
      `UPDATE ei_auth_tokens SET used_at = now() WHERE user_id = $1 AND purpose = 'verify_email' AND used_at IS NULL`,
      [userId],
    );
    await pool.query(
      `INSERT INTO ei_auth_tokens (token_hash, user_id, purpose, expires_at)
       VALUES ($1, $2, 'verify_email', $3::timestamptz), ($4, $2, 'verify_email', $5::timestamptz)`,
      [linkHash, userId, linkExpiresIso, codeHash, codeExpiresIso],
    );
    return { token, code };
  }

  static async consumeVerificationCode(userId: string, rawCode: string): Promise<boolean> {
    const clean = rawCode.trim();
    if (!/^\d{6}$/.test(clean)) return false;
    const codeHash = hashToken(`otp:${userId}:${clean}`);

    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      const rec = Object.hasOwn(vault.authTokens, codeHash) ? vault.authTokens[codeHash] : null;
      if (!rec || rec.userId !== userId || rec.purpose !== "verify_email" || rec.usedAt !== null) return false;
      if (Date.parse(rec.expiresAt) <= Date.now()) return false;
      const nowIso = new Date().toISOString();
      const nextTokens = { ...vault.authTokens };
      for (const [k, item] of Object.entries(nextTokens)) {
        if (item.userId === userId && item.purpose === "verify_email" && !item.usedAt) {
          nextTokens[k] = { ...item, usedAt: nowIso };
        }
      }
      writeLocalDevVault({ ...vault, authTokens: nextTokens });
      return true;
    }

    await ensureTokensTable(pool);
    const { rows } = await pool.query<{ user_id: string }>(
      `UPDATE ei_auth_tokens SET used_at = now()
       WHERE token_hash = $1 AND user_id = $2 AND purpose = 'verify_email' AND used_at IS NULL AND expires_at > now()
       RETURNING user_id`,
      [codeHash, userId],
    );
    if (!rows[0]) return false;
    await pool.query(
      `UPDATE ei_auth_tokens SET used_at = now() WHERE user_id = $1 AND purpose = 'verify_email' AND used_at IS NULL`,
      [userId],
    );
    return true;
  }
}
