import type { Pool } from "pg";

/**
 * Checks whether a table already exists via `to_regclass` before executing DDL.
 * Prevents `must be owner of table` (42501) when the runtime DB role is non-owner.
 */
export async function ensureTableReady(pool: Pool, tableName: string, ddlSql: string): Promise<void> {
  const regName = `public.${tableName}`;
  const check = await pool.query<{ exists: string | null }>(`SELECT to_regclass($1) AS exists`, [regName]);
  if (check.rows[0]?.exists) return;

  try {
    await pool.query(ddlSql);
  } catch (err) {
    const code = (err as { code?: string })?.code;
    if (code === "42501") {
      const recheck = await pool.query<{ exists: string | null }>(`SELECT to_regclass($1) AS exists`, [regName]);
      if (recheck.rows[0]?.exists) return;
    }
    throw err;
  }
}
