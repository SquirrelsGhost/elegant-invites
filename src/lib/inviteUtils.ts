import { getLocalizedPreview } from "@/data/previews/getLocalizedPreview";
import { getTemplateBySlug, TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import { getPricingTier } from "@/lib/constants";
import type { Locale } from "@/lib/localeCatalog";
import type { InvitationRecord, InvitationTemplate, InviteExperienceData } from "@/types/invite.types";
import type { VipGuestContextData } from "@/types/upsell.types";

const DIACRITIC_MAP: Record<string, string> = {
  ä: "ae", ö: "oe", ü: "ue", ß: "ss",
  ğ: "g", ş: "s", ı: "i", İ: "i", ç: "c",
  ł: "l", đ: "d", ø: "o",
};

export function sanitizeSlug(raw: string): string {
  const lowered = raw
    .trim()
    .toLowerCase()
    .replace(/[äöüßğşıİçłđø]/g, (ch) => DIACRITIC_MAP[ch] ?? ch)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");
  return lowered
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 62);
}

export function buildGoogleMapsUrl(venueName: string, venueCity: string, customUrl?: string | null): string {
  const trimmed = customUrl?.trim() ?? "";
  if (trimmed.startsWith("https://")) return trimmed;
  const query = encodeURIComponent(`${venueName} ${venueCity}`.trim() || "Event Venue");
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function formatIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function escapeIcsText(raw: string): string {
  return raw.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

export function buildIcsContent(data: InviteExperienceData): string {
  const parsed = new Date(data.eventDateIso);
  const start = Number.isNaN(parsed.getTime()) ? new Date(Date.now() + 86_400_000) : parsed;
  const end = new Date(start.getTime() + 4 * 3_600_000);
  const location = [data.venueName, data.venueAddress, data.venueCity].filter(Boolean).join(", ");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Elegant Invites//Event Calendar//EN",
    "BEGIN:VEVENT",
    `UID:${data.slug}@elegant-invites.com`,
    `DTSTAMP:${formatIcsUtc(new Date())}`,
    `DTSTART:${formatIcsUtc(start)}`,
    `DTEND:${formatIcsUtc(end)}`,
    `SUMMARY:${escapeIcsText(data.hostsLine)}`,
    `DESCRIPTION:${escapeIcsText(data.headline)}`,
    `LOCATION:${escapeIcsText(location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

const WHATSAPP_PREFIX: Record<Locale, string> = {
  EN: "You are invited",
  DE: "Herzliche Einladung",
  TR: "Özel Davetiye",
  AR: "دعوة خاصة",
  FR: "Vous êtes invités",
  ES: "Estás invitado/a",
  IT: "Siete invitati",
  NL: "U bent uitgenodigd",
  RU: "Вы приглашены",
  PL: "Serdecznie zapraszamy",
  PT: "Está convidado",
  SQ: "Jeni të ftuar",
};

export function buildWhatsAppShareUrl(url: string, hostsLine: string, locale: Locale): string {
  const label = WHATSAPP_PREFIX[locale] ?? WHATSAPP_PREFIX.EN;
  const prefix = `${label} — ${hostsLine}: `;
  return `https://wa.me/?text=${encodeURIComponent(`${prefix}${url}`)}`;
}

export function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  const str = value === null || value === undefined ? "" : String(value);
  const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function templateToExperienceData(tpl: InvitationTemplate, locale: Locale): InviteExperienceData {
  const preview = getLocalizedPreview(tpl, locale);
  return {
    slug: tpl.slug,
    templateSlug: tpl.slug,
    templateName: tpl.name,
    palette: tpl.palette,
    ornament: tpl.ornament,
    waxColor: tpl.waxColor,
    envelopeBg: tpl.envelopeBg,
    envelopeStyle: "wax-seal",
    monogram: preview.monogram,
    hostsLine: preview.hostsLine,
    headline: preview.headline,
    eventDateIso: preview.eventDateIso,
    dateLabel: preview.dateLabel,
    timeLabel: preview.timeLabel,
    venueName: preview.venueName,
    venueCity: preview.venueCity,
    venueAddress: preview.venueAddress,
    mapsUrl: preview.mapsUrl,
    dressCode: preview.dressCode,
    note: preview.note,
    schedule: [...preview.schedule],
    locale,
    secondaryLocale: null,
    whiteLabel: false,
    photoLimit: 500,
    isDemo: true,
  };
}

export function recordToExperienceData(rec: InvitationRecord, vipGuest: VipGuestContextData | null = null): InviteExperienceData {
  const tpl = getTemplateBySlug(rec.templateSlug) ?? TEMPLATES_CATALOG[0];
  const tierDef = getPricingTier(rec.tier);
  const extras = rec.extras;
  return {
    slug: rec.slug,
    templateSlug: tpl.slug,
    templateName: tpl.name,
    palette: tpl.palette,
    ornament: tpl.ornament,
    waxColor: tpl.waxColor,
    envelopeBg: tpl.envelopeBg,
    envelopeStyle: rec.envelopeStyle,
    monogram: rec.monogram || tpl.preview.monogram,
    hostsLine: rec.hostsLine,
    headline: rec.headline || tpl.preview.headline,
    eventDateIso: rec.eventDateIso || tpl.preview.eventDateIso,
    dateLabel: rec.dateLabel,
    timeLabel: rec.timeLabel,
    venueName: rec.venueName,
    venueCity: rec.venueCity,
    venueAddress: rec.venueAddress,
    mapsUrl: buildGoogleMapsUrl(rec.venueName, rec.venueCity, rec.mapsUrl),
    dressCode: rec.dressCode,
    note: rec.hostNote,
    schedule: rec.schedule,
    locale: rec.locale,
    secondaryLocale: rec.secondaryLocale,
    whiteLabel: rec.whiteLabel,
    photoLimit: tierDef?.photoLimit ?? 0,
    isDemo: false,
    subEvents: extras?.subEvents?.length ? extras.subEvents : undefined,
    giftRegistry: extras?.giftRegistry?.enabled ? extras.giftRegistry : null,
    seatingLookupEnabled: Boolean(extras?.seatingLookupEnabled && extras?.guestList?.length),
    extraLocales: extras?.extraLocales?.length ? extras.extraLocales : undefined,
    vipGuest,
  };
}
