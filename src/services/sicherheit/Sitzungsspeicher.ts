import type { Pool, QueryResultRow } from "pg";
import { getPool } from "@/db";
import { ensureTableReady } from "@/db/ensureTableReady";

export interface SessionRecord {
  sessionId: string; userId: string; userAgentHash: string; deviceHash?: string;
  currentTokenId: string; previousTokenId?: string; rotatedAt: number; expiresAt: number; revoked: boolean;
}

export interface Sitzungsspeicher {
  lade(sessionId: string): Promise<SessionRecord | null>;
  speichere(record: SessionRecord): Promise<void>;
  rotiere(sessionId: string, expectedTokenId: string, nextTokenId: string, at: number): Promise<boolean>;
  widerrufe(sessionId: string): Promise<void>;
  widerrufeNutzer(userId: string): Promise<void>;
  widerrufeAndereNutzerSitzungen(userId: string, keepSessionId: string): Promise<void>;
  zaehleAktiveNutzerSitzungen(userId: string): Promise<number>;
}

const DEFAULT_FALLBACK_TTL_MS = 4 * 60 * 60 * 1000;
const ADMIN_MAX_IDLE_MS = 2 * 60 * 60 * 1000;
const CUSTOMER_MAX_IDLE_MS = 14 * 24 * 60 * 60 * 1000;
const MAX_MEMORY_SESSIONS = 10_000;
const KEY = Symbol.for("elegant-invites.sitzungswachdienst.store");
const holder = globalThis as typeof globalThis & { [KEY]?: Map<string, SessionRecord> };
const sessions: Map<string, SessionRecord> = (holder[KEY] ??= new Map());

function maxIdleForUser(userId: string): number {
  return userId === "cockpit-admin" ? ADMIN_MAX_IDLE_MS : CUSTOMER_MAX_IDLE_MS;
}

const memoryStore: Sitzungsspeicher = {
  async lade(sessionId) { return sessions.get(sessionId) ?? null; },
  async speichere(record) {
    if (!sessions.has(record.sessionId) && sessions.size >= MAX_MEMORY_SESSIONS) {
      const now = Date.now();
      for (const [id, r] of sessions) if (r.revoked || r.expiresAt <= now) sessions.delete(id);
      if (sessions.size >= MAX_MEMORY_SESSIONS) {
        const oldest = sessions.keys().next().value;
        if (oldest !== undefined) sessions.delete(oldest);
      }
    }
    sessions.set(record.sessionId, record);
  },
  async rotiere(sessionId, expectedTokenId, nextTokenId, at) {
    const record = sessions.get(sessionId);
    if (!record || record.currentTokenId !== expectedTokenId || record.revoked) return false;
    sessions.set(sessionId, { ...record, previousTokenId: record.currentTokenId, currentTokenId: nextTokenId, rotatedAt: at });
    return true;
  },
  async widerrufe(sessionId) {
    const record = sessions.get(sessionId);
    if (record) sessions.set(sessionId, { ...record, revoked: true });
  },
  async widerrufeNutzer(userId) {
    for (const [id, record] of sessions.entries()) if (record.userId === userId) sessions.set(id, { ...record, revoked: true });
  },
  async widerrufeAndereNutzerSitzungen(userId, keepSessionId) {
    for (const [id, record] of sessions.entries()) {
      if (record.userId === userId && id !== keepSessionId) sessions.set(id, { ...record, revoked: true });
    }
  },
  async zaehleAktiveNutzerSitzungen(userId) {
    const now = Date.now();
    const maxIdle = maxIdleForUser(userId);
    let count = 0;
    for (const r of sessions.values()) {
      if (r.userId === userId && !r.revoked && r.expiresAt > now && now - r.rotatedAt <= maxIdle) count += 1;
    }
    return count;
  },
};

const SESSIONS_SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS ei_sessions (
    session_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, user_agent_hash TEXT NOT NULL,
    device_hash TEXT, current_token_id TEXT NOT NULL, previous_token_id TEXT,
    rotated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    expires_at TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '4 hours'),
    revoked BOOLEAN NOT NULL DEFAULT FALSE, created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS idx_ei_sessions_user ON ei_sessions (user_id);
`;

let tableReady: Promise<void> | null = null;
function ensureTable(pool: Pool): Promise<void> {
  tableReady ??= ensureTableReady(pool, "ei_sessions", SESSIONS_SCHEMA_SQL).catch((err) => {
    tableReady = null;
    throw err;
  });
  return tableReady;
}

interface SessionRow {
  session_id: string; user_id: string; user_agent_hash: string; device_hash: string | null;
  current_token_id: string; previous_token_id: string | null; rotated_at: Date; expires_at: Date | null; revoked: boolean;
}

function postgresStore(pool: Pool): Sitzungsspeicher {
  const run = async <R extends QueryResultRow = SessionRow>(sql: string, params: unknown[]) => {
    await ensureTable(pool);
    return pool.query<R>(sql, params);
  };
  return {
    async lade(sessionId) {
      const { rows } = await run(`SELECT * FROM ei_sessions WHERE session_id = $1`, [sessionId]);
      const r = rows[0];
      if (!r) return null;
      return {
        sessionId: r.session_id, userId: r.user_id, userAgentHash: r.user_agent_hash,
        deviceHash: r.device_hash ?? undefined, currentTokenId: r.current_token_id,
        previousTokenId: r.previous_token_id ?? undefined, rotatedAt: r.rotated_at.getTime(),
        expiresAt: r.expires_at ? r.expires_at.getTime() : r.rotated_at.getTime() + DEFAULT_FALLBACK_TTL_MS,
        revoked: r.revoked,
      };
    },
    async speichere(rec) {
      await run(
        `INSERT INTO ei_sessions (session_id, user_id, user_agent_hash, device_hash, current_token_id, rotated_at, expires_at) VALUES ($1, $2, $3, $4, $5, to_timestamp($6 / 1000.0), to_timestamp($7 / 1000.0))`,
        [rec.sessionId, rec.userId, rec.userAgentHash, rec.deviceHash ?? null, rec.currentTokenId, rec.rotatedAt, rec.expiresAt],
      );
    },
    async rotiere(sessionId, expectedTokenId, nextTokenId, at) {
      const res = await run(`UPDATE ei_sessions SET previous_token_id = current_token_id, current_token_id = $3, rotated_at = to_timestamp($4 / 1000.0) WHERE session_id = $1 AND current_token_id = $2 AND NOT revoked`, [sessionId, expectedTokenId, nextTokenId, at]);
      return (res.rowCount ?? 0) > 0;
    },
    async widerrufe(sessionId) { await run(`UPDATE ei_sessions SET revoked = TRUE WHERE session_id = $1`, [sessionId]); },
    async widerrufeNutzer(userId) { await run(`UPDATE ei_sessions SET revoked = TRUE WHERE user_id = $1`, [userId]); },
    async widerrufeAndereNutzerSitzungen(userId, keepSessionId) {
      await run(`UPDATE ei_sessions SET revoked = TRUE WHERE user_id = $1 AND session_id <> $2`, [userId, keepSessionId]);
    },
    async zaehleAktiveNutzerSitzungen(userId) {
      const { rows } = await run<{ cnt: number }>(`SELECT COUNT(*)::int AS cnt FROM ei_sessions WHERE user_id = $1 AND NOT revoked AND expires_at > now() AND rotated_at > (now() - ($2 * interval '1 millisecond'))`, [userId, maxIdleForUser(userId)]);
      return rows[0]?.cnt ?? 0;
    },
  };
}

export function getSitzungsspeicher(): Sitzungsspeicher {
  const pool = getPool();
  return pool ? postgresStore(pool) : memoryStore;
}
