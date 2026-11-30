import { randomBytes } from "node:crypto";
import { getPool } from "@/db";
import { ensurePhotosTable, mapLocalPhotoMeta, mapPhotoMetaRow, type PhotoMetaRow } from "@/services/invites/photoDbMapper";
import { readLocalDevVault, writeLocalDevVault, type LocalPhotoRecord } from "@/services/sicherheit/localDevJsonStore";
import type { GuestPhotoMeta } from "@/types/invite.types";

export interface CreatePhotoInput {
  inviteSlug: string;
  guestName: string;
  caption: string | null;
  mimeType: string;
  bytes: Buffer;
  width: number | null;
  height: number | null;
}

export class PhotoStore {
  static async listBySlug(slug: string, limit = 120): Promise<GuestPhotoMeta[]> {
    const clean = slug.trim().toLowerCase();
    const safeLimit = Math.min(200, Math.max(1, Math.trunc(limit)));
    const pool = getPool();
    if (!pool) {
      return Object.values(readLocalDevVault().photos)
        .filter((p) => p.inviteSlug === clean)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, safeLimit)
        .map(mapLocalPhotoMeta);
    }
    await ensurePhotosTable(pool);
    const { rows } = await pool.query<PhotoMetaRow>(
      `SELECT id, invite_slug, guest_name, caption, mime_type, size_bytes, width, height, created_at
       FROM ei_photos WHERE invite_slug = $1 ORDER BY created_at DESC LIMIT $2`,
      [clean, safeLimit],
    );
    return rows.map(mapPhotoMetaRow);
  }

  static async countBySlug(slug: string): Promise<number> {
    const clean = slug.trim().toLowerCase();
    const pool = getPool();
    if (!pool) {
      return Object.values(readLocalDevVault().photos).filter((p) => p.inviteSlug === clean).length;
    }
    await ensurePhotosTable(pool);
    const { rows } = await pool.query<{ cnt: number }>(
      `SELECT COUNT(*)::int AS cnt FROM ei_photos WHERE invite_slug = $1`,
      [clean],
    );
    return rows[0]?.cnt ?? 0;
  }

  static async countAll(): Promise<number> {
    const pool = getPool();
    if (!pool) return Object.keys(readLocalDevVault().photos).length;
    await ensurePhotosTable(pool);
    const { rows } = await pool.query<{ cnt: number }>(`SELECT COUNT(*)::int AS cnt FROM ei_photos`);
    return rows[0]?.cnt ?? 0;
  }

  static async getBinaryById(id: string): Promise<{ mimeType: string; bytes: Buffer; inviteSlug: string } | null> {
    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      const rec = Object.hasOwn(vault.photos, id) ? vault.photos[id] : null;
      if (!rec) return null;
      return { mimeType: rec.mimeType, bytes: Buffer.from(rec.imageBase64, "base64"), inviteSlug: rec.inviteSlug };
    }
    await ensurePhotosTable(pool);
    const { rows } = await pool.query<{ mime_type: string; image_bytes: Buffer; invite_slug: string }>(
      `SELECT mime_type, image_bytes, invite_slug FROM ei_photos WHERE id = $1 LIMIT 1`,
      [id],
    );
    const row = rows[0];
    return row ? { mimeType: row.mime_type, bytes: row.image_bytes, inviteSlug: row.invite_slug } : null;
  }

  static async create(input: CreatePhotoInput): Promise<GuestPhotoMeta> {
    const id = `ph_${randomBytes(8).toString("hex")}`;
    const createdAt = new Date().toISOString();
    const cleanSlug = input.inviteSlug.trim().toLowerCase();
    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      const rec: LocalPhotoRecord = {
        id,
        inviteSlug: cleanSlug,
        guestName: input.guestName,
        caption: input.caption,
        mimeType: input.mimeType,
        sizeBytes: input.bytes.length,
        width: input.width,
        height: input.height,
        imageBase64: input.bytes.toString("base64"),
        createdAt,
      };
      writeLocalDevVault({ ...vault, photos: { ...vault.photos, [id]: rec } });
      return mapLocalPhotoMeta(rec);
    }
    await ensurePhotosTable(pool);
    const { rows } = await pool.query<PhotoMetaRow>(
      `INSERT INTO ei_photos (id, invite_slug, guest_name, caption, mime_type, size_bytes, width, height, image_bytes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, invite_slug, guest_name, caption, mime_type, size_bytes, width, height, created_at`,
      [id, cleanSlug, input.guestName, input.caption, input.mimeType, input.bytes.length, input.width, input.height, input.bytes],
    );
    return mapPhotoMetaRow(rows[0]);
  }

  static async deleteByIdForSlug(id: string, slug: string): Promise<boolean> {
    const cleanSlug = slug.trim().toLowerCase();
    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      const rec = Object.hasOwn(vault.photos, id) ? vault.photos[id] : null;
      if (!rec || rec.inviteSlug !== cleanSlug) return false;
      const nextPhotos = { ...vault.photos };
      delete nextPhotos[id];
      writeLocalDevVault({ ...vault, photos: nextPhotos });
      return true;
    }
    await ensurePhotosTable(pool);
    const res = await pool.query(`DELETE FROM ei_photos WHERE id = $1 AND invite_slug = $2`, [id, cleanSlug]);
    return (res.rowCount ?? 0) > 0;
  }

  static async deleteAllBySlug(slug: string): Promise<void> {
    const cleanSlug = slug.trim().toLowerCase();
    const pool = getPool();
    if (!pool) {
      const vault = readLocalDevVault();
      const nextPhotos: Record<string, LocalPhotoRecord> = {};
      for (const [k, v] of Object.entries(vault.photos)) {
        if (v.inviteSlug !== cleanSlug) nextPhotos[k] = v;
      }
      writeLocalDevVault({ ...vault, photos: nextPhotos });
      return;
    }
    await ensurePhotosTable(pool);
    await pool.query(`DELETE FROM ei_photos WHERE invite_slug = $1`, [cleanSlug]);
  }
}
