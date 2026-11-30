import { randomBytes } from "node:crypto";
import type { Pool } from "pg";
import { getPool } from "@/db";
import { ensureTableReady } from "@/db/ensureTableReady";
import { sanitizePermissions } from "@/lib/permissions";
import { readLocalDevVault, writeLocalDevVault } from "@/services/sicherheit/localDevJsonStore";
import type { CustomerAccount } from "@/types/auth.types";
import type { Permission } from "@/types/permissions.types";

interface AccountRow {
  id: string;
  name: string;
  email: string;
  canonical_email: string;
  password_hash: string;
  sitzungs_version: number;
  gesperrt_am: Date | null;
  ban_reason: string | null;
  permissions: string[];
  email_verified_at: Date | null;
  created_at: Date;
}

const SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS ei_users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    canonical_email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    sitzungs_version INTEGER NOT NULL DEFAULT 1,
    gesperrt_am TIMESTAMPTZ,
    ban_reason TEXT,
    permissions TEXT[] NOT NULL DEFAULT ARRAY['invites:create']::TEXT[],
    email_verified_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS idx_ei_users_canonical ON ei_users (canonical_email);
`;

let tableReady: Promise<void> | null = null;
function ensureAccountsTable(pool: Pool): Promise<void> {
  tableReady ??= ensureTableReady(pool, "ei_users", SCHEMA_SQL).catch((e) => {
    tableReady = null;
    throw e;
  });
  return tableReady;
}

function mapRow(r: AccountRow): CustomerAccount {
  return {
    id: r.id,
    name: r.name,
    email: r.email,
    canonicalEmail: r.canonical_email,
    passwordHash: r.password_hash,
    sitzungsVersion: r.sitzungs_version,
    gesperrtAm: r.gesperrt_am?.toISOString(),
    banReason: r.ban_reason ?? undefined,
    permissions: sanitizePermissions(r.permissions),
    emailVerifiedAt: r.email_verified_at?.toISOString() ?? null,
    createdAt: r.created_at.toISOString(),
  };
}

export class CustomerAccountStore {
  static async findById(id: string): Promise<CustomerAccount | null> {
    const pool = getPool();
    if (!pool) return Object.hasOwn(readLocalDevVault().accounts, id) ? readLocalDevVault().accounts[id] : null;
    await ensureAccountsTable(pool);
    const { rows } = await pool.query<AccountRow>(`SELECT * FROM ei_users WHERE id = $1`, [id]);
    return rows[0] ? mapRow(rows[0]) : null;
  }

  static async findByCanonicalEmail(canonicalEmail: string): Promise<CustomerAccount | null> {
    const pool = getPool();
    if (!pool) return Object.values(readLocalDevVault().accounts).find((a) => a.canonicalEmail === canonicalEmail) ?? null;
    await ensureAccountsTable(pool);
    const { rows } = await pool.query<AccountRow>(`SELECT * FROM ei_users WHERE canonical_email = $1`, [canonicalEmail]);
    return rows[0] ? mapRow(rows[0]) : null;
  }

  static async countAll(): Promise<number> {
    const pool = getPool();
    if (!pool) return Object.keys(readLocalDevVault().accounts).length;
    await ensureAccountsTable(pool);
    const { rows } = await pool.query<{ cnt: number }>(`SELECT COUNT(*)::int AS cnt FROM ei_users`);
    return rows[0]?.cnt ?? 0;
  }

  static async create(input: {
    name: string;
    email: string;
    canonicalEmail: string;
    passwordHash: string;
  }): Promise<CustomerAccount> {
    const record: CustomerAccount = {
      id: `usr_${randomBytes(10).toString("hex")}`,
      name: input.name,
      email: input.email,
      canonicalEmail: input.canonicalEmail,
      passwordHash: input.passwordHash,
      sitzungsVersion: 1,
      permissions: ["invites:create"],
      emailVerifiedAt: null,
      createdAt: new Date().toISOString(),
    };
    const pool = getPool();
    if (!pool) {
      const s = readLocalDevVault();
      writeLocalDevVault({ ...s, accounts: { ...s.accounts, [record.id]: record } });
      return record;
    }
    await ensureAccountsTable(pool);
    const { rows } = await pool.query<AccountRow>(
      `INSERT INTO ei_users (id, name, email, canonical_email, password_hash, permissions)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [record.id, record.name, record.email, record.canonicalEmail, record.passwordHash, record.permissions],
    );
    return mapRow(rows[0]);
  }

  static async grantPermissions(userId: string, permissionsToAdd: readonly Permission[]): Promise<CustomerAccount | null> {
    const clean = sanitizePermissions(permissionsToAdd);
    if (clean.length === 0) return CustomerAccountStore.findById(userId);
    const pool = getPool();
    if (!pool) {
      const s = readLocalDevVault();
      if (!Object.hasOwn(s.accounts, userId)) return null;
      const cur = s.accounts[userId];
      const updated = { ...cur, permissions: sanitizePermissions([...cur.permissions, ...clean]) };
      writeLocalDevVault({ ...s, accounts: { ...s.accounts, [userId]: updated } });
      return updated;
    }
    await ensureAccountsTable(pool);
    const { rows } = await pool.query<AccountRow>(
      `UPDATE ei_users SET permissions = ARRAY(SELECT DISTINCT UNNEST(permissions || $2::text[])) WHERE id = $1 RETURNING *`,
      [userId, clean],
    );
    return rows[0] ? mapRow(rows[0]) : null;
  }

  static async updatePasswordAndBumpVersion(userId: string, passwordHash: string): Promise<number | null> {
    const pool = getPool();
    if (!pool) {
      const s = readLocalDevVault();
      if (!Object.hasOwn(s.accounts, userId)) return null;
      const cur = s.accounts[userId];
      const nextVersion = cur.sitzungsVersion + 1;
      writeLocalDevVault({
        ...s,
        accounts: { ...s.accounts, [userId]: { ...cur, passwordHash, sitzungsVersion: nextVersion } },
      });
      return nextVersion;
    }
    await ensureAccountsTable(pool);
    const { rows } = await pool.query<{ sitzungs_version: number }>(
      `UPDATE ei_users SET password_hash = $2, sitzungs_version = sitzungs_version + 1 WHERE id = $1 RETURNING sitzungs_version`,
      [userId, passwordHash],
    );
    return rows[0]?.sitzungs_version ?? null;
  }

  static async markEmailVerified(userId: string): Promise<boolean> {
    const pool = getPool();
    if (!pool) {
      const s = readLocalDevVault();
      if (!Object.hasOwn(s.accounts, userId)) return false;
      const cur = s.accounts[userId];
      if (!cur.emailVerifiedAt) {
        writeLocalDevVault({
          ...s,
          accounts: { ...s.accounts, [userId]: { ...cur, emailVerifiedAt: new Date().toISOString() } },
        });
      }
      return true;
    }
    await ensureAccountsTable(pool);
    const res = await pool.query(
      `UPDATE ei_users SET email_verified_at = COALESCE(email_verified_at, now()) WHERE id = $1`,
      [userId],
    );
    return (res.rowCount ?? 0) > 0;
  }

  static async setPermissions(userId: string, permissions: readonly Permission[]): Promise<CustomerAccount | null> {
    const clean = sanitizePermissions(permissions);
    const nextPerms: Permission[] = clean.length > 0 ? clean : ["invites:create"];
    const pool = getPool();
    if (!pool) {
      const s = readLocalDevVault();
      if (!Object.hasOwn(s.accounts, userId)) return null;
      const updated = { ...s.accounts[userId], permissions: nextPerms };
      writeLocalDevVault({ ...s, accounts: { ...s.accounts, [userId]: updated } });
      return updated;
    }
    await ensureAccountsTable(pool);
    const { rows } = await pool.query<AccountRow>(
      `UPDATE ei_users SET permissions = $2::text[] WHERE id = $1 RETURNING *`,
      [userId, nextPerms],
    );
    return rows[0] ? mapRow(rows[0]) : null;
  }
}
