import type { Pool } from "pg";

const ADD_COLUMN_RE = /ADD\s+COLUMN\s+IF\s+NOT\s+EXISTS\s+([a-z_][a-z0-9_]*)/gi;

function extractRequiredColumns(ddlSql: string): string[] {
  const cols = new Set<string>();
  for (const match of ddlSql.matchAll(ADD_COLUMN_RE)) {
    if (match[1]) cols.add(match[1].toLowerCase());
  }
  return [...cols];
}

async function isSchemaSatisfied(pool: Pool, tableName: string, requiredCols: string[]): Promise<boolean> {
  const check = await pool.query<{ exists: string | null }>(`SELECT to_regclass($1) AS exists`, [`public.${tableName}`]);
  if (!check.rows[0]?.exists) return false;
  if (requiredCols.length === 0) return true;

  const { rows } = await pool.query<{ column_name: string }>(
    `SELECT column_name FROM information_schema.columns WHERE table_schema = 'public' AND table_name = $1`,
    [tableName],
  );
  const existing = new Set(rows.map((r) => r.column_name.toLowerCase()));
  return requiredCols.every((col) => existing.has(col));
}

/**
 * Ensures a table and all declared `ADD COLUMN IF NOT EXISTS` migrations exist.
 * Prevents `must be owner of table` (42501) when non-owner roles inspect satisfied schemas.
 */
export async function ensureTableReady(pool: Pool, tableName: string, ddlSql: string): Promise<void> {
  const requiredCols = extractRequiredColumns(ddlSql);
  if (await isSchemaSatisfied(pool, tableName, requiredCols)) return;

  try {
    await pool.query(ddlSql);
  } catch (err) {
    const code = (err as { code?: string })?.code;
    if (code === "42501" && (await isSchemaSatisfied(pool, tableName, requiredCols))) return;
    throw err;
  }
}
