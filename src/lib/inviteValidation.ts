import { TEMPLATE_SLUGS } from "@/lib/constants";
import { cleanInvitationExtras } from "@/lib/inviteExtrasValidation";
import { sanitizeSlug } from "@/lib/inviteUtils";
import { normalizeLocale, type Locale } from "@/lib/seoLocales";
import type {
  CreateInvitationInput,
  EnvelopeStyle,
  InvitationScheduleItem,
  UpdateInvitationInput,
} from "@/types/invite.types";

const RESERVED_SLUGS = new Set<string>([
  ...TEMPLATE_SLUGS,
  "studio",
  "login",
  "pricing",
  "templates",
  "account",
  "cockpit",
  "api",
  "legal",
  "privacy",
  "terms",
]);

const VALID_ENVELOPES = new Set<EnvelopeStyle>(["wax-seal", "ribbon", "minimal"]);
const TEMPLATE_SET = new Set<string>(TEMPLATE_SLUGS);

export function isReservedSlug(slug: string): boolean {
  return RESERVED_SLUGS.has(slug) || !/^[a-z0-9][a-z0-9-]{1,60}[a-z0-9]$/.test(slug);
}

export function cleanTextField(raw: unknown, maxLen: number, fallback = ""): string {
  if (typeof raw !== "string") return fallback;
  return raw.replace(/[\u0000-\u001f\u007f<>]/g, "").trim().slice(0, maxLen);
}

export function cleanMapsUrl(raw: unknown): string {
  const cleaned = cleanTextField(raw, 400);
  if (!cleaned) return "";
  return cleaned.startsWith("https://") ? cleaned : "";
}

export function cleanSchedule(raw: unknown): InvitationScheduleItem[] {
  if (!Array.isArray(raw)) return [];
  const out: InvitationScheduleItem[] = [];
  for (const item of raw.slice(0, 6)) {
    if (!item || typeof item !== "object") continue;
    const obj = item as Record<string, unknown>;
    const time = cleanTextField(obj.time, 24);
    const title = cleanTextField(obj.title, 80);
    const subtitle = cleanTextField(obj.subtitle, 120);
    if (time && title) {
      out.push(subtitle ? { time, title, subtitle } : { time, title });
    }
  }
  return out;
}

export function parseCreateInvitationBody(
  body: Record<string, unknown>,
): { ok: true; data: CreateInvitationInput } | { ok: false; error: string } {
  const slug = sanitizeSlug(typeof body.slug === "string" ? body.slug : "");
  if (isReservedSlug(slug)) {
    return { ok: false, error: "Choose a unique URL slug (3–62 letters, numbers, or dashes; template names are reserved)." };
  }
  const templateSlug = typeof body.templateSlug === "string" ? body.templateSlug.trim() : "";
  if (!TEMPLATE_SET.has(templateSlug)) {
    return { ok: false, error: "Selected design suite does not exist." };
  }
  const hostsLine = cleanTextField(body.hostsLine, 90);
  const dateLabel = cleanTextField(body.dateLabel, 80);
  const venueName = cleanTextField(body.venueName, 90);
  const venueCity = cleanTextField(body.venueCity, 80);
  if (hostsLine.length < 2 || !dateLabel || !venueName) {
    return { ok: false, error: "Hosts line, date, and venue name are required." };
  }

  const locale: Locale = normalizeLocale(typeof body.locale === "string" ? body.locale : null) ?? "EN";
  const rawSec = normalizeLocale(typeof body.secondaryLocale === "string" ? body.secondaryLocale : null);
  const secondaryLocale = rawSec && rawSec !== locale ? rawSec : null;
  const rawEnv = typeof body.envelopeStyle === "string" ? (body.envelopeStyle as EnvelopeStyle) : "wax-seal";
  const envelopeStyle: EnvelopeStyle = VALID_ENVELOPES.has(rawEnv) ? rawEnv : "wax-seal";

  return {
    ok: true,
    data: {
      slug,
      templateSlug,
      title: cleanTextField(body.title, 100, hostsLine),
      hostsLine,
      headline: cleanTextField(body.headline, 220),
      eventDateIso: cleanTextField(body.eventDateIso, 40),
      dateLabel,
      timeLabel: cleanTextField(body.timeLabel, 80),
      venueName,
      venueCity,
      venueAddress: cleanTextField(body.venueAddress, 140),
      mapsUrl: cleanMapsUrl(body.mapsUrl),
      dressCode: cleanTextField(body.dressCode, 100),
      hostNote: cleanTextField(body.hostNote, 300),
      monogram: cleanTextField(body.monogram, 16, "E & I"),
      envelopeStyle,
      schedule: cleanSchedule(body.schedule),
      locale,
      secondaryLocale,
      published: body.published === true,
      whiteLabel: body.whiteLabel === true,
      conciergeRequested: body.conciergeRequested === true,
      ...(body.extras !== undefined ? { extras: cleanInvitationExtras(body.extras) } : {}),
    },
  };
}

export function parsePatchInvitationBody(
  body: Record<string, unknown>,
): { ok: true; data: UpdateInvitationInput } | { ok: false; error: string } {
  const patch: UpdateInvitationInput = {};
  if (typeof body.slug === "string") {
    const slug = sanitizeSlug(body.slug);
    if (isReservedSlug(slug)) return { ok: false, error: "Invalid or reserved URL slug." };
    patch.slug = slug;
  }
  if (typeof body.templateSlug === "string") {
    const tpl = body.templateSlug.trim();
    if (!TEMPLATE_SET.has(tpl)) return { ok: false, error: "Unknown design suite." };
    patch.templateSlug = tpl;
  }
  if (typeof body.hostsLine === "string") patch.hostsLine = cleanTextField(body.hostsLine, 90);
  if (typeof body.title === "string") patch.title = cleanTextField(body.title, 100);
  if (typeof body.headline === "string") patch.headline = cleanTextField(body.headline, 220);
  if (typeof body.eventDateIso === "string") patch.eventDateIso = cleanTextField(body.eventDateIso, 40);
  if (typeof body.dateLabel === "string") patch.dateLabel = cleanTextField(body.dateLabel, 80);
  if (typeof body.timeLabel === "string") patch.timeLabel = cleanTextField(body.timeLabel, 80);
  if (typeof body.venueName === "string") patch.venueName = cleanTextField(body.venueName, 90);
  if (typeof body.venueCity === "string") patch.venueCity = cleanTextField(body.venueCity, 80);
  if (typeof body.venueAddress === "string") patch.venueAddress = cleanTextField(body.venueAddress, 140);
  if (typeof body.mapsUrl === "string") patch.mapsUrl = cleanMapsUrl(body.mapsUrl);
  if (typeof body.dressCode === "string") patch.dressCode = cleanTextField(body.dressCode, 100);
  if (typeof body.hostNote === "string") patch.hostNote = cleanTextField(body.hostNote, 300);
  if (typeof body.monogram === "string") patch.monogram = cleanTextField(body.monogram, 16, "E & I");
  if (typeof body.envelopeStyle === "string" && VALID_ENVELOPES.has(body.envelopeStyle as EnvelopeStyle)) {
    patch.envelopeStyle = body.envelopeStyle as EnvelopeStyle;
  }
  if (body.schedule !== undefined) patch.schedule = cleanSchedule(body.schedule);
  if (typeof body.locale === "string") patch.locale = normalizeLocale(body.locale) ?? "EN";
  if (body.secondaryLocale !== undefined) {
    patch.secondaryLocale = typeof body.secondaryLocale === "string" ? normalizeLocale(body.secondaryLocale) : null;
  }
  if (typeof body.published === "boolean") patch.published = body.published;
  if (typeof body.whiteLabel === "boolean") patch.whiteLabel = body.whiteLabel;
  if (typeof body.conciergeRequested === "boolean") patch.conciergeRequested = body.conciergeRequested;
  if (body.extras !== undefined) patch.extras = cleanInvitationExtras(body.extras);
  return { ok: true, data: patch };
}
