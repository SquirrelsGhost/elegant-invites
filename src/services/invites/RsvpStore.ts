import { randomBytes } from "node:crypto";
import type { Pool } from "pg";
import { getPool } from "@/db";
import { ensureTableReady } from "@/db/ensureTableReady";
import { readLocalDevVault, writeLocalDevVault } from "@/services/sicherheit/localDevJsonStore";
import type { RsvpSubmission, RsvpSummary } from "@/types/invite.types";

interface RsvpRow {
  id: string;
  invite_slug: string;
  guest_name: string;
  guest_email: string | null;
  attending: boolean;
  party_size: number;
  dietary_note: string | null;
  message: string | null;
  created_at: Date;
}

const RSVP_SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS ei_rsvps (
    id TEXT PRIMARY KEY,
    invite_slug TEXT NOT NULL,
    guest_name TEXT NOT NULL,
    guest_email TEXT,
    attending BOOLEAN NOT NULL,
    party_size INTEGER NOT NULL DEFAULT 1,
    dietary_note TEXT,
    message TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS idx_ei_rsvps_slug ON ei_rsvps (invite_slug);
`;

let rsvpTableReady: Promise<void> | null = null;

function ensureRsvpTable(pool: Pool): Promise<void> {
  rsvpTableReady ??= ensureTableReady(pool, "ei_rsvps", RSVP_SCHEMA_SQL).catch((err) => {
    rsvpTableReady = null;
    throw err;
  });
  return rsvpTableReady;
}

function mapRsvpRow(row: RsvpRow): RsvpSubmission {
  return {
    id: row.id,
    inviteSlug: row.invite_slug,
    guestName: row.guest_name,
    guestEmail: row.guest_email,
    attending: row.attending,
    partySize: row.party_size,
    dietaryNote: row.dietary_note,
    message: row.message,
    createdAt: row.created_at.toISOString(),
  };
}

export class RsvpStore {
  static async record(input: {
    inviteSlug: string;
    guestName: string;
    guestEmail: string | null;
    attending: boolean;
    partySize: number;
    dietaryNote: string | null;
    message: string | null;
  }): Promise<RsvpSubmission> {
    const entry: RsvpSubmission = {
      id: `rsvp_${randomBytes(8).toString("hex")}`,
      inviteSlug: input.inviteSlug,
      guestName: input.guestName,
      guestEmail: input.guestEmail,
      attending: input.attending,
      partySize: input.partySize,
      dietaryNote: input.dietaryNote,
      message: input.message,
      createdAt: new Date().toISOString(),
    };

    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      writeLocalDevVault({ ...vault, rsvps: { ...vault.rsvps, [entry.id]: entry } });
      return entry;
    }

    await ensureRsvpTable(pool);
    await pool.query(
      `INSERT INTO ei_rsvps (id, invite_slug, guest_name, guest_email, attending, party_size, dietary_note, message)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [entry.id, entry.inviteSlug, entry.guestName, entry.guestEmail, entry.attending, entry.partySize, entry.dietaryNote, entry.message],
    );
    return entry;
  }

  static async listBySlug(inviteSlug: string): Promise<RsvpSubmission[]> {
    const clean = inviteSlug.trim().toLowerCase();
    const pool = getPool();
    if (!pool) {
      return Object.values(readLocalDevVault().rsvps)
        .filter((r) => r.inviteSlug === clean)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 1000);
    }
    await ensureRsvpTable(pool);
    const { rows } = await pool.query<RsvpRow>(
      `SELECT * FROM ei_rsvps WHERE invite_slug = $1 ORDER BY created_at DESC LIMIT 1000`,
      [clean],
    );
    return rows.map(mapRsvpRow);
  }

  static async summarizeBySlug(inviteSlug: string): Promise<RsvpSummary> {
    const list = await RsvpStore.listBySlug(inviteSlug);
    let attendingResponses = 0;
    let attendingGuests = 0;
    let declinedCount = 0;
    for (const item of list) {
      if (item.attending) {
        attendingResponses += 1;
        attendingGuests += item.partySize;
      } else {
        declinedCount += 1;
      }
    }
    return { totalResponses: list.length, attendingResponses, attendingGuests, declinedCount };
  }

  static async countAll(): Promise<number> {
    const pool = getPool();
    if (!pool) {
      return Object.keys(readLocalDevVault().rsvps).length;
    }
    await ensureRsvpTable(pool);
    const { rows } = await pool.query<{ cnt: number }>(`SELECT COUNT(*)::int AS cnt FROM ei_rsvps`);
    return rows[0]?.cnt ?? 0;
  }
}
