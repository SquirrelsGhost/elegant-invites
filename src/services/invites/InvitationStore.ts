import { randomBytes } from "node:crypto";
import { getPool } from "@/db";
import { isReservedSlug } from "@/lib/inviteValidation";
import { ensureInvitationsTable, mapInvitationRow, type InvitationRow } from "@/services/invites/invitationDbMapper";
import { readLocalDevVault, writeLocalDevVault } from "@/services/sicherheit/localDevJsonStore";
import type { CreateInvitationInput, InvitationRecord, PricingTierId, UpdateInvitationInput } from "@/types/invite.types";
import type { AddonId } from "@/types/upsell.types";

export class InvitationStore {
  static async listByOwner(ownerUserId: string): Promise<InvitationRecord[]> {
    const pool = getPool();
    if (!pool) {
      return Object.values(readLocalDevVault().invitations)
        .filter((inv) => inv.ownerUserId === ownerUserId)
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    }
    await ensureInvitationsTable(pool);
    const { rows } = await pool.query<InvitationRow>(
      `SELECT * FROM ei_invitations WHERE owner_user_id = $1 ORDER BY updated_at DESC`,
      [ownerUserId],
    );
    return rows.map(mapInvitationRow);
  }

  static async findBySlug(slug: string): Promise<InvitationRecord | null> {
    const clean = slug.trim().toLowerCase();
    const pool = getPool();
    if (!pool) {
      return Object.values(readLocalDevVault().invitations).find((inv) => inv.slug === clean) ?? null;
    }
    await ensureInvitationsTable(pool);
    const { rows } = await pool.query<InvitationRow>(`SELECT * FROM ei_invitations WHERE slug = $1 LIMIT 1`, [clean]);
    return rows[0] ? mapInvitationRow(rows[0]) : null;
  }

  static async findByIdForOwner(id: string, ownerUserId: string): Promise<InvitationRecord | null> {
    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      const rec = Object.hasOwn(vault.invitations, id) ? vault.invitations[id] : null;
      return rec && rec.ownerUserId === ownerUserId ? rec : null;
    }
    await ensureInvitationsTable(pool);
    const { rows } = await pool.query<InvitationRow>(
      `SELECT * FROM ei_invitations WHERE id = $1 AND owner_user_id = $2 LIMIT 1`,
      [id, ownerUserId],
    );
    return rows[0] ? mapInvitationRow(rows[0]) : null;
  }

  static async create(
    ownerUserId: string,
    input: CreateInvitationInput,
  ): Promise<{ ok: true; record: InvitationRecord } | { ok: false; error: string; status: number }> {
    if (isReservedSlug(input.slug)) return { ok: false, error: "URL slug is invalid or reserved.", status: 400 };
    const now = new Date().toISOString();
    const rec: InvitationRecord = {
      id: `inv_${randomBytes(8).toString("hex")}`,
      slug: input.slug,
      ownerUserId,
      templateSlug: input.templateSlug,
      tier: input.tier ?? "essential",
      title: input.title,
      hostsLine: input.hostsLine,
      headline: input.headline,
      eventDateIso: input.eventDateIso,
      dateLabel: input.dateLabel,
      timeLabel: input.timeLabel,
      venueName: input.venueName,
      venueCity: input.venueCity,
      venueAddress: input.venueAddress,
      mapsUrl: input.mapsUrl,
      dressCode: input.dressCode,
      hostNote: input.hostNote,
      monogram: input.monogram,
      envelopeStyle: input.envelopeStyle,
      schedule: input.schedule,
      locale: input.locale,
      secondaryLocale: input.secondaryLocale,
      published: input.published === true,
      whiteLabel: input.whiteLabel === true,
      conciergeRequested: input.conciergeRequested === true,
      ...(input.extras && Object.keys(input.extras).length > 0 ? { extras: input.extras } : {}),
      createdAt: now,
      updatedAt: now,
    };

    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      if (Object.values(vault.invitations).some((v) => v.slug === rec.slug)) {
        return { ok: false, error: "This invitation URL is already taken.", status: 409 };
      }
      writeLocalDevVault({ ...vault, invitations: { ...vault.invitations, [rec.id]: rec } });
      return { ok: true, record: rec };
    }

    await ensureInvitationsTable(pool);
    try {
      const { rows } = await pool.query<InvitationRow>(
        `INSERT INTO ei_invitations (
          id, slug, owner_user_id, template_slug, tier, title, hosts_line, headline,
          event_date, event_date_iso, time_label, venue_name, venue_city, venue_address,
          maps_url, dress_code, host_note, monogram, envelope_style, schedule_json,
          locale, secondary_locale, published, white_label, concierge_requested, extras_json
        ) VALUES (
          $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20::jsonb,$21,$22,$23,$24,$25,$26::jsonb
        ) RETURNING *`,
        [
          rec.id, rec.slug, rec.ownerUserId, rec.templateSlug, rec.tier, rec.title, rec.hostsLine,
          rec.headline, rec.dateLabel, rec.eventDateIso, rec.timeLabel, rec.venueName, rec.venueCity,
          rec.venueAddress, rec.mapsUrl, rec.dressCode, rec.hostNote, rec.monogram, rec.envelopeStyle,
          JSON.stringify(rec.schedule), rec.locale, rec.secondaryLocale, rec.published, rec.whiteLabel,
          rec.conciergeRequested, JSON.stringify(rec.extras ?? {}),
        ],
      );
      return { ok: true, record: mapInvitationRow(rows[0]) };
    } catch (error) {
      const code = (error as { code?: string })?.code;
      if (code === "23505") return { ok: false, error: "This invitation URL is already taken.", status: 409 };
      throw error;
    }
  }

  static async update(
    id: string,
    ownerUserId: string,
    patch: UpdateInvitationInput,
  ): Promise<{ ok: true; record: InvitationRecord } | { ok: false; error: string; status: number }> {
    const existing = await InvitationStore.findByIdForOwner(id, ownerUserId);
    if (!existing) return { ok: false, error: "Invitation not found.", status: 404 };
    if (patch.slug && isReservedSlug(patch.slug)) return { ok: false, error: "URL slug is invalid or reserved.", status: 400 };

    const merged: InvitationRecord = {
      ...existing,
      ...patch,
      ...(patch.extras !== undefined ? { extras: { ...existing.extras, ...patch.extras } } : {}),
      updatedAt: new Date().toISOString(),
    };
    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      if (patch.slug && Object.values(vault.invitations).some((v) => v.id !== id && v.slug === merged.slug)) {
        return { ok: false, error: "This invitation URL is already taken.", status: 409 };
      }
      writeLocalDevVault({ ...vault, invitations: { ...vault.invitations, [id]: merged } });
      return { ok: true, record: merged };
    }

    await ensureInvitationsTable(pool);
    try {
      const { rows } = await pool.query<InvitationRow>(
        `UPDATE ei_invitations SET
          slug = $3, template_slug = $4, tier = $5, title = $6, hosts_line = $7, headline = $8,
          event_date = $9, event_date_iso = $10, time_label = $11, venue_name = $12, venue_city = $13,
          venue_address = $14, maps_url = $15, dress_code = $16, host_note = $17, monogram = $18,
          envelope_style = $19, schedule_json = $20::jsonb, locale = $21, secondary_locale = $22,
          published = $23, white_label = $24, concierge_requested = $25, extras_json = $26::jsonb, updated_at = now()
         WHERE id = $1 AND owner_user_id = $2 RETURNING *`,
        [
          id, ownerUserId, merged.slug, merged.templateSlug, merged.tier, merged.title, merged.hostsLine,
          merged.headline, merged.dateLabel, merged.eventDateIso, merged.timeLabel, merged.venueName,
          merged.venueCity, merged.venueAddress, merged.mapsUrl, merged.dressCode, merged.hostNote,
          merged.monogram, merged.envelopeStyle, JSON.stringify(merged.schedule), merged.locale,
          merged.secondaryLocale, merged.published, merged.whiteLabel, merged.conciergeRequested,
          JSON.stringify(merged.extras ?? {}),
        ],
      );
      return rows[0] ? { ok: true, record: mapInvitationRow(rows[0]) } : { ok: false, error: "Not found.", status: 404 };
    } catch (error) {
      const code = (error as { code?: string })?.code;
      if (code === "23505") return { ok: false, error: "This invitation URL is already taken.", status: 409 };
      throw error;
    }
  }

  static async publishByIdForOwner(id: string, ownerUserId: string, tier: PricingTierId): Promise<boolean> {
    const tierPatch: UpdateInvitationInput =
      tier === "royal"
        ? { whiteLabel: true }
        : tier === "signature"
          ? { whiteLabel: false, conciergeRequested: false }
          : { secondaryLocale: null, whiteLabel: false, conciergeRequested: false };
    const res = await InvitationStore.update(id, ownerUserId, {
      published: true,
      tier,
      ...tierPatch,
    });
    return res.ok;
  }

  static async getAdminSummary(): Promise<{
    totalCount: number;
    publishedCount: number;
    conciergeRequests: {
      id: string;
      slug: string;
      hostsLine: string;
      ownerUserId: string;
      ownerEmail: string | null;
      tier: PricingTierId;
      eventDate: string;
      venueCity: string;
      updatedAt: string;
    }[];
  }> {
    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      const all = Object.values(vault.invitations);
      return {
        totalCount: all.length,
        publishedCount: all.filter((i) => i.published).length,
        conciergeRequests: all
          .filter((i) => i.conciergeRequested)
          .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
          .slice(0, 20)
          .map((i) => ({
            id: i.id,
            slug: i.slug,
            hostsLine: i.hostsLine,
            ownerUserId: i.ownerUserId,
            ownerEmail: vault.accounts[i.ownerUserId]?.email ?? null,
            tier: i.tier,
            eventDate: i.dateLabel,
            venueCity: i.venueCity,
            updatedAt: i.updatedAt,
          })),
      };
    }
    await ensureInvitationsTable(pool);
    const [countsRes, conciergeRes] = await Promise.all([
      pool.query<{ total: number; pub: number }>(
        `SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE published)::int AS pub FROM ei_invitations`,
      ),
      pool.query<{
        id: string;
        slug: string;
        hosts_line: string;
        owner_user_id: string;
        owner_email: string | null;
        tier: string;
        event_date: string;
        venue_city: string;
        updated_at: Date;
      }>(
        `SELECT i.id, i.slug, i.hosts_line, i.owner_user_id, u.email AS owner_email, i.tier, i.event_date, i.venue_city, i.updated_at
         FROM ei_invitations i
         LEFT JOIN ei_users u ON u.id = i.owner_user_id
         WHERE i.concierge_requested = TRUE
         ORDER BY i.updated_at DESC
         LIMIT 20`,
      ),
    ]);
    return {
      totalCount: countsRes.rows[0]?.total ?? 0,
      publishedCount: countsRes.rows[0]?.pub ?? 0,
      conciergeRequests: conciergeRes.rows.map((r) => ({
        id: r.id,
        slug: r.slug,
        hostsLine: r.hosts_line,
        ownerUserId: r.owner_user_id,
        ownerEmail: r.owner_email,
        tier: (r.tier === "royal" || r.tier === "signature" ? r.tier : "essential") as PricingTierId,
        eventDate: r.event_date,
        venueCity: r.venue_city,
        updatedAt: r.updated_at.toISOString(),
      })),
    };
  }

  static async unpublishById(id: string): Promise<boolean> {
    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      const rec = Object.hasOwn(vault.invitations, id) ? vault.invitations[id] : null;
      if (!rec) return false;
      writeLocalDevVault({
        ...vault,
        invitations: { ...vault.invitations, [id]: { ...rec, published: false, updatedAt: new Date().toISOString() } },
      });
      return true;
    }
    await ensureInvitationsTable(pool);
    const res = await pool.query(
      `UPDATE ei_invitations SET published = FALSE, updated_at = now() WHERE id = $1`,
      [id],
    );
    return (res.rowCount ?? 0) > 0;
  }

  static async delete(id: string, ownerUserId: string): Promise<boolean> {
    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      const rec = Object.hasOwn(vault.invitations, id) ? vault.invitations[id] : null;
      if (!rec || rec.ownerUserId !== ownerUserId) return false;
      const nextInv = { ...vault.invitations };
      delete nextInv[id];
      writeLocalDevVault({ ...vault, invitations: nextInv });
      return true;
    }
    await ensureInvitationsTable(pool);
    const res = await pool.query(`DELETE FROM ei_invitations WHERE id = $1 AND owner_user_id = $2`, [id, ownerUserId]);
    return (res.rowCount ?? 0) > 0;
  }

  static async mergeEnabledAddons(id: string, ownerUserId: string, addons: readonly AddonId[]): Promise<boolean> {
    if (addons.length === 0) return true;
    const existing = await InvitationStore.findByIdForOwner(id, ownerUserId);
    if (!existing) return false;
    const mergedSet = new Set<AddonId>([...(existing.extras?.enabledAddons ?? []), ...addons]);
    const nextExtras = {
      ...existing.extras,
      enabledAddons: [...mergedSet],
      ...(mergedSet.has("forever-archive") ? { archiveYears: 5 } : {}),
      ...(mergedSet.has("seating-vip") ? { seatingLookupEnabled: true } : {}),
    };
    const res = await InvitationStore.update(id, ownerUserId, { extras: nextExtras });
    return res.ok;
  }

  static async listPostEventReminderCandidates(nowMs = Date.now()): Promise<InvitationRecord[]> {
    const minAgeMs = 1 * 86_400_000;
    const maxAgeMs = 30 * 86_400_000;
    const isCandidate = (rec: InvitationRecord): boolean => {
      if (!rec.published || !rec.eventDateIso) return false;
      if (rec.extras?.postEventEmailSentAt) return false;
      if (rec.extras?.enabledAddons?.includes("forever-archive")) return false;
      const evtMs = Date.parse(rec.eventDateIso);
      if (!Number.isFinite(evtMs)) return false;
      const age = nowMs - evtMs;
      return age >= minAgeMs && age <= maxAgeMs;
    };

    const pool = getPool();
    if (!pool) {
      return Object.values(readLocalDevVault().invitations).filter(isCandidate);
    }
    await ensureInvitationsTable(pool);
    const { rows } = await pool.query<InvitationRow>(
      `SELECT * FROM ei_invitations WHERE published = TRUE AND event_date_iso <> '' ORDER BY updated_at DESC LIMIT 200`,
    );
    return rows.map(mapInvitationRow).filter(isCandidate);
  }

  static async markPostEventEmailSent(id: string, ownerUserId: string): Promise<void> {
    const existing = await InvitationStore.findByIdForOwner(id, ownerUserId);
    if (!existing) return;
    await InvitationStore.update(id, ownerUserId, {
      extras: { ...existing.extras, postEventEmailSentAt: new Date().toISOString() },
    });
  }
}
