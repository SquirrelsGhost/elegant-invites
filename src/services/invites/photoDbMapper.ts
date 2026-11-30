import type { Pool } from "pg";
import { ensureTableReady } from "@/db/ensureTableReady";
import type { LocalPhotoRecord } from "@/services/sicherheit/localDevJsonStore";
import type { GuestPhotoMeta } from "@/types/invite.types";

export interface PhotoMetaRow {
  id: string;
  invite_slug: string;
  guest_name: string;
  caption: string | null;
  mime_type: string;
  size_bytes: number;
  width: number | null;
  height: number | null;
  created_at: Date;
}

const PHOTOS_SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS ei_photos (
    id TEXT PRIMARY KEY,
    invite_slug TEXT NOT NULL,
    guest_name TEXT NOT NULL,
    caption TEXT,
    mime_type TEXT NOT NULL,
    size_bytes INTEGER NOT NULL,
    width INTEGER,
    height INTEGER,
    image_bytes BYTEA NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS idx_ei_photos_slug_created ON ei_photos (invite_slug, created_at DESC);
`;

let photosTableReady: Promise<void> | null = null;
export function ensurePhotosTable(pool: Pool): Promise<void> {
  photosTableReady ??= ensureTableReady(pool, "ei_photos", PHOTOS_SCHEMA_SQL).catch((err) => {
    photosTableReady = null;
    throw err;
  });
  return photosTableReady;
}

export function mapPhotoMetaRow(r: PhotoMetaRow): GuestPhotoMeta {
  return {
    id: r.id,
    inviteSlug: r.invite_slug,
    guestName: r.guest_name,
    caption: r.caption,
    mimeType: r.mime_type,
    sizeBytes: r.size_bytes,
    width: r.width,
    height: r.height,
    imageUrl: `/api/photos/file/${r.id}`,
    createdAt: r.created_at.toISOString(),
  };
}

export function mapLocalPhotoMeta(r: LocalPhotoRecord): GuestPhotoMeta {
  return {
    id: r.id,
    inviteSlug: r.inviteSlug,
    guestName: r.guestName,
    caption: r.caption,
    mimeType: r.mimeType,
    sizeBytes: r.sizeBytes,
    width: r.width,
    height: r.height,
    imageUrl: `/api/photos/file/${r.id}`,
    createdAt: r.createdAt,
  };
}
