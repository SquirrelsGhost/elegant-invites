import { randomBytes } from "node:crypto";
import type { Pool } from "pg";
import { getPool } from "@/db";
import { ensureTableReady } from "@/db/ensureTableReady";
import { normalizeLocale } from "@/lib/seoLocales";
import { isValidBespokePackageId } from "@/lib/upsellCatalog";
import { readLocalDevVault, writeLocalDevVault } from "@/services/sicherheit/localDevJsonStore";
import type { BespokePackageId, CreateCustomRequestInput, CustomRequestRecord, CustomRequestStatus } from "@/types/upsell.types";

interface CustomRequestRow {
  id: string;
  user_id: string | null;
  invitation_id: string | null;
  package_id: string;
  name: string;
  email: string;
  phone: string;
  event_type: string;
  event_date: string;
  guest_count: number | null;
  budget_eur: number | null;
  desired_domain: string;
  details: string;
  locale: string;
  status: string;
  stripe_order_id: string | null;
  created_at: Date;
  updated_at: Date;
}

const VALID_STATUSES = new Set<CustomRequestStatus>(["new", "contacted", "quoted", "paid", "completed", "archived"]);

const SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS ei_custom_requests (
    id TEXT PRIMARY KEY,
    user_id TEXT,
    invitation_id TEXT,
    package_id TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    event_type TEXT NOT NULL DEFAULT '',
    event_date TEXT NOT NULL DEFAULT '',
    guest_count INTEGER,
    budget_eur INTEGER,
    desired_domain TEXT NOT NULL DEFAULT '',
    details TEXT NOT NULL DEFAULT '',
    locale TEXT NOT NULL DEFAULT 'EN',
    status TEXT NOT NULL DEFAULT 'new',
    stripe_order_id TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS idx_ei_custom_requests_status ON ei_custom_requests (status, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_ei_custom_requests_user ON ei_custom_requests (user_id);
`;

let tableReady: Promise<void> | null = null;
function ensureCustomRequestsTable(pool: Pool): Promise<void> {
  tableReady ??= ensureTableReady(pool, "ei_custom_requests", SCHEMA_SQL).catch((err) => {
    tableReady = null;
    throw err;
  });
  return tableReady;
}

function normalizeStatus(raw: string | undefined | null): CustomRequestStatus {
  const clean = raw?.trim().toLowerCase() as CustomRequestStatus;
  return VALID_STATUSES.has(clean) ? clean : "new";
}

function mapRow(r: CustomRequestRow): CustomRequestRecord {
  return {
    id: r.id,
    userId: r.user_id,
    invitationId: r.invitation_id,
    packageId: isValidBespokePackageId(r.package_id) ? r.package_id : "bespoke-design",
    name: r.name,
    email: r.email,
    phone: r.phone,
    eventType: r.event_type,
    eventDate: r.event_date,
    guestCount: r.guest_count,
    budgetEur: r.budget_eur,
    desiredDomain: r.desired_domain,
    details: r.details,
    locale: normalizeLocale(r.locale) ?? "EN",
    status: normalizeStatus(r.status),
    stripeOrderId: r.stripe_order_id,
    createdAt: r.created_at.toISOString(),
    updatedAt: r.updated_at.toISOString(),
  };
}

export function isValidCustomRequestStatus(raw: string | undefined | null): raw is CustomRequestStatus {
  return Boolean(raw && VALID_STATUSES.has(raw.trim().toLowerCase() as CustomRequestStatus));
}

export class CustomRequestStore {
  static async create(input: CreateCustomRequestInput): Promise<CustomRequestRecord> {
    const now = new Date().toISOString();
    const rec: CustomRequestRecord = {
      id: `req_${randomBytes(8).toString("hex")}`,
      userId: input.userId,
      invitationId: input.invitationId,
      packageId: input.packageId as BespokePackageId,
      name: input.name,
      email: input.email,
      phone: input.phone,
      eventType: input.eventType,
      eventDate: input.eventDate,
      guestCount: input.guestCount,
      budgetEur: input.budgetEur,
      desiredDomain: input.desiredDomain,
      details: input.details,
      locale: input.locale,
      status: input.status ?? "new",
      stripeOrderId: input.stripeOrderId ?? null,
      createdAt: now,
      updatedAt: now,
    };

    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      writeLocalDevVault({ ...vault, customRequests: { ...vault.customRequests, [rec.id]: rec } });
      return rec;
    }

    await ensureCustomRequestsTable(pool);
    const { rows } = await pool.query<CustomRequestRow>(
      `INSERT INTO ei_custom_requests (
        id, user_id, invitation_id, package_id, name, email, phone, event_type,
        event_date, guest_count, budget_eur, desired_domain, details, locale, status, stripe_order_id
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16) RETURNING *`,
      [
        rec.id, rec.userId, rec.invitationId, rec.packageId, rec.name, rec.email, rec.phone,
        rec.eventType, rec.eventDate, rec.guestCount, rec.budgetEur, rec.desiredDomain,
        rec.details, rec.locale, rec.status, rec.stripeOrderId,
      ],
    );
    return mapRow(rows[0]);
  }

  static async listRecent(limit = 30): Promise<CustomRequestRecord[]> {
    const capped = Math.min(100, Math.max(1, limit));
    const pool = getPool();
    if (!pool) {
      return Object.values(readLocalDevVault().customRequests)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, capped);
    }
    await ensureCustomRequestsTable(pool);
    const { rows } = await pool.query<CustomRequestRow>(
      `SELECT * FROM ei_custom_requests ORDER BY created_at DESC LIMIT $1`,
      [capped],
    );
    return rows.map(mapRow);
  }

  static async findById(id: string): Promise<CustomRequestRecord | null> {
    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      return Object.hasOwn(vault.customRequests, id) ? vault.customRequests[id] : null;
    }
    await ensureCustomRequestsTable(pool);
    const { rows } = await pool.query<CustomRequestRow>(`SELECT * FROM ei_custom_requests WHERE id = $1 LIMIT 1`, [id]);
    return rows[0] ? mapRow(rows[0]) : null;
  }

  static async updateStatus(
    id: string,
    status: CustomRequestStatus,
    stripeOrderId?: string | null,
  ): Promise<CustomRequestRecord | null> {
    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      const existing = Object.hasOwn(vault.customRequests, id) ? vault.customRequests[id] : null;
      if (!existing) return null;
      const updated: CustomRequestRecord = {
        ...existing,
        status,
        stripeOrderId: stripeOrderId !== undefined ? stripeOrderId : existing.stripeOrderId,
        updatedAt: new Date().toISOString(),
      };
      writeLocalDevVault({ ...vault, customRequests: { ...vault.customRequests, [id]: updated } });
      return updated;
    }
    await ensureCustomRequestsTable(pool);
    const { rows } = await pool.query<CustomRequestRow>(
      `UPDATE ei_custom_requests
       SET status = $2, stripe_order_id = COALESCE($3, stripe_order_id), updated_at = now()
       WHERE id = $1 RETURNING *`,
      [id, status, stripeOrderId ?? null],
    );
    return rows[0] ? mapRow(rows[0]) : null;
  }

  static async countOpen(): Promise<number> {
    const pool = getPool();
    if (!pool) {
      return Object.values(readLocalDevVault().customRequests).filter(
        (r) => r.status !== "completed" && r.status !== "archived",
      ).length;
    }
    await ensureCustomRequestsTable(pool);
    const { rows } = await pool.query<{ cnt: number }>(
      `SELECT COUNT(*)::int AS cnt FROM ei_custom_requests WHERE status NOT IN ('completed', 'archived')`,
    );
    return rows[0]?.cnt ?? 0;
  }
}
