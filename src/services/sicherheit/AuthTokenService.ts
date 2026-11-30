import { createHash, randomBytes } from "node:crypto";
import type { Pool } from "pg";
import { getPool } from "@/db";
import { ensureTableReady } from "@/db/ensureTableReady";
import { readLocalDevVault, writeLocalDevVault } from "@/services/sicherheit/localDevJsonStore";

export type AuthTokenPurpose = "verify_email" | "reset_password";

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
      writeLocalDevVault({
        ...vault,
        authTokens: {
          ...vault.authTokens,
          [tokenHash]: { ...rec, usedAt: new Date().toISOString() },
        },
      });
      return rec.userId;
    }

    await ensureTokensTable(pool);
    const { rows } = await pool.query<{ user_id: string }>(
      `UPDATE ei_auth_tokens SET used_at = now()
       WHERE token_hash = $1 AND purpose = $2 AND used_at IS NULL AND expires_at > now()
       RETURNING user_id`,
      [tokenHash, purpose],
    );
    return rows[0]?.user_id ?? null;
  }
}
