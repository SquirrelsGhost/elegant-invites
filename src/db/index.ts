import { Pool } from "pg";
import { buildPgConnectionConfig } from "@/db/pgHttpsTunnel";

const KEY = Symbol.for("elegant-invites.pg.pool");
const holder = globalThis as typeof globalThis & { [KEY]?: { url: string; pool: Pool } };

function normalizeConnectionString(raw: string): string {
  if (raw.includes("sslmode=require") && !raw.includes("uselibpqcompat=")) {
    return raw.replace("sslmode=require", "sslmode=verify-full");
  }
  return raw;
}

/** Shared PostgreSQL pool (supports both standard TLS Postgres and Pycie TLS-443 HTTPS tunnel). */
export function getPool(): Pool | null {
  const url = (process.env.DATABASE_URL || process.env.POSTGRES_URL)?.trim();
  if (!url) {
    if (process.env.VERCEL_ENV === "production" || process.env.REQUIRE_DATABASE === "1") {
      throw new Error("CRITICAL: DATABASE_URL is required in production.");
    }
    return null;
  }
  const normalized = normalizeConnectionString(url);
  if (holder[KEY]?.url === normalized) {
    return holder[KEY].pool;
  }
  const pool = new Pool(
    buildPgConnectionConfig(normalized, {
      max: 6,
      idleTimeoutMillis: 60_000,
      keepAlive: true,
      connectionTimeoutMillis: 8_000,
      statement_timeout: 5_000,
      query_timeout: 6_000,
    }),
  );
  pool.on("error", (err) => console.error("[pg.pool] Idle client error:", err.message));
  holder[KEY] = { url: normalized, pool };
  return pool;
}
