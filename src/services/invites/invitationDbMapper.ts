import type { Pool } from "pg";
import { ensureTableReady } from "@/db/ensureTableReady";
import type { Locale } from "@/lib/localeCatalog";
import { normalizeLocale } from "@/lib/seoLocales";
import type { EnvelopeStyle, InvitationRecord, InvitationScheduleItem, PricingTierId } from "@/types/invite.types";
import type { InvitationExtras } from "@/types/upsell.types";

export interface InvitationRow {
  id: string;
  slug: string;
  owner_user_id: string;
  template_slug: string;
  tier: string;
  title: string;
  hosts_line: string;
  headline: string;
  event_date: string;
  event_date_iso: string;
  time_label: string;
  venue_name: string;
  venue_city: string;
  venue_address: string;
  maps_url: string;
  dress_code: string;
  host_note: string;
  monogram: string;
  envelope_style: string;
  schedule_json: InvitationScheduleItem[] | string;
  locale: string;
  secondary_locale: string | null;
  published: boolean;
  white_label: boolean;
  concierge_requested: boolean;
  extras_json: InvitationExtras | string | null;
  created_at: Date;
  updated_at: Date;
}

const SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS ei_invitations (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    owner_user_id TEXT NOT NULL REFERENCES ei_users(id) ON DELETE CASCADE,
    template_slug TEXT NOT NULL,
    tier TEXT NOT NULL CHECK (tier IN ('essential', 'signature', 'royal')),
    title TEXT NOT NULL,
    hosts_line TEXT NOT NULL,
    headline TEXT NOT NULL DEFAULT '',
    event_date TEXT NOT NULL,
    event_date_iso TEXT NOT NULL DEFAULT '',
    time_label TEXT NOT NULL DEFAULT '',
    venue_name TEXT NOT NULL,
    venue_city TEXT NOT NULL,
    venue_address TEXT NOT NULL DEFAULT '',
    maps_url TEXT NOT NULL DEFAULT '',
    dress_code TEXT NOT NULL DEFAULT '',
    host_note TEXT NOT NULL DEFAULT '',
    monogram TEXT NOT NULL DEFAULT 'E&I',
    envelope_style TEXT NOT NULL DEFAULT 'wax-seal',
    schedule_json JSONB NOT NULL DEFAULT '[]'::jsonb,
    locale TEXT NOT NULL DEFAULT 'EN',
    secondary_locale TEXT,
    published BOOLEAN NOT NULL DEFAULT FALSE,
    white_label BOOLEAN NOT NULL DEFAULT FALSE,
    concierge_requested BOOLEAN NOT NULL DEFAULT FALSE,
    extras_json JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
  );
  ALTER TABLE ei_invitations ADD COLUMN IF NOT EXISTS headline TEXT NOT NULL DEFAULT '';
  ALTER TABLE ei_invitations ADD COLUMN IF NOT EXISTS event_date_iso TEXT NOT NULL DEFAULT '';
  ALTER TABLE ei_invitations ADD COLUMN IF NOT EXISTS time_label TEXT NOT NULL DEFAULT '';
  ALTER TABLE ei_invitations ADD COLUMN IF NOT EXISTS venue_address TEXT NOT NULL DEFAULT '';
  ALTER TABLE ei_invitations ADD COLUMN IF NOT EXISTS maps_url TEXT NOT NULL DEFAULT '';
  ALTER TABLE ei_invitations ADD COLUMN IF NOT EXISTS dress_code TEXT NOT NULL DEFAULT '';
  ALTER TABLE ei_invitations ADD COLUMN IF NOT EXISTS host_note TEXT NOT NULL DEFAULT '';
  ALTER TABLE ei_invitations ADD COLUMN IF NOT EXISTS monogram TEXT NOT NULL DEFAULT 'E&I';
  ALTER TABLE ei_invitations ADD COLUMN IF NOT EXISTS envelope_style TEXT NOT NULL DEFAULT 'wax-seal';
  ALTER TABLE ei_invitations ADD COLUMN IF NOT EXISTS schedule_json JSONB NOT NULL DEFAULT '[]'::jsonb;
  ALTER TABLE ei_invitations ADD COLUMN IF NOT EXISTS secondary_locale TEXT;
  ALTER TABLE ei_invitations ADD COLUMN IF NOT EXISTS concierge_requested BOOLEAN NOT NULL DEFAULT FALSE;
  ALTER TABLE ei_invitations ADD COLUMN IF NOT EXISTS extras_json JSONB NOT NULL DEFAULT '{}'::jsonb;
  CREATE INDEX IF NOT EXISTS idx_ei_invitations_owner ON ei_invitations (owner_user_id);
`;

let tableReady: Promise<void> | null = null;
export function ensureInvitationsTable(pool: Pool): Promise<void> {
  tableReady ??= ensureTableReady(pool, "ei_invitations", SCHEMA_SQL).catch((e) => {
    tableReady = null;
    throw e;
  });
  return tableReady;
}

export function mapInvitationRow(r: InvitationRow): InvitationRecord {
  const schedule = Array.isArray(r.schedule_json) ? r.schedule_json : [];
  const locale: Locale = normalizeLocale(r.locale) ?? "EN";
  const sec = normalizeLocale(r.secondary_locale);
  const env = (r.envelope_style === "ribbon" || r.envelope_style === "minimal" ? r.envelope_style : "wax-seal") as EnvelopeStyle;
  const tier = (r.tier === "signature" || r.tier === "royal" ? r.tier : "essential") as PricingTierId;
  let extras: InvitationExtras | undefined;
  if (r.extras_json && typeof r.extras_json === "object" && !Array.isArray(r.extras_json)) {
    extras = r.extras_json;
  } else if (typeof r.extras_json === "string" && r.extras_json.startsWith("{")) {
    try {
      extras = JSON.parse(r.extras_json) as InvitationExtras;
    } catch {
      extras = undefined;
    }
  }

  return {
    id: r.id,
    slug: r.slug,
    ownerUserId: r.owner_user_id,
    templateSlug: r.template_slug,
    tier,
    title: r.title,
    hostsLine: r.hosts_line,
    headline: r.headline,
    eventDateIso: r.event_date_iso,
    dateLabel: r.event_date,
    timeLabel: r.time_label,
    venueName: r.venue_name,
    venueCity: r.venue_city,
    venueAddress: r.venue_address,
    mapsUrl: r.maps_url,
    dressCode: r.dress_code,
    hostNote: r.host_note,
    monogram: r.monogram,
    envelopeStyle: env,
    schedule,
    locale,
    secondaryLocale: sec && sec !== locale ? sec : null,
    published: r.published,
    whiteLabel: r.white_label,
    conciergeRequested: r.concierge_requested,
    ...(extras && Object.keys(extras).length > 0 ? { extras } : {}),
    createdAt: r.created_at.toISOString(),
    updatedAt: r.updated_at.toISOString(),
  };
}
