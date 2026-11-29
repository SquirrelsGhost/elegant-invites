import { getPool } from "@/db";
import { err, ok } from "@/lib/api";

export async function GET(): Promise<Response> {
  try {
    const pool = getPool();
    let db = "local-fallback";
    if (pool) {
      await pool.query("SELECT 1");
      db = "postgres-ok";
    }
    return ok({ status: "ok", service: "elegant-invites", db, ts: new Date().toISOString() });
  } catch (error) {
    console.error("[GET /api/health]", error);
    return err("Database health check failed.", 503);
  }
}
