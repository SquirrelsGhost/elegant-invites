import { getLocalizedPreview } from "@/data/previews/getLocalizedPreview";
import { getTemplateBySlug, TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import { getPricingTier } from "@/lib/constants";
import { buildGoogleMapsUrl, sanitizeSlug } from "@/lib/inviteUtils";
import { getIntlLocale, type Locale } from "@/lib/localeCatalog";
import type { CreateInvitationInput, InvitationRecord, InviteExperienceData } from "@/types/invite.types";

export interface StudioDraftState extends CreateInvitationInput {
  id: string | null;
  published: boolean;
}

export function deriveMonogramFromHosts(hostsLine: string): string {
  const parts = hostsLine
    .split(/\s*(?:&|\+|und|ve|et|y|e|en|и|i|و|dhe)\s*/i)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    const first = parts[0]?.[0]?.toUpperCase() ?? "";
    const second = parts[1]?.[0]?.toUpperCase() ?? "";
    if (first && second) return `${first} & ${second}`;
  }
  const single = hostsLine.trim()[0]?.toUpperCase();
  return single || "E & I";
}

export function formatDateLabelsFromIso(isoLocal: string, locale: Locale): { dateLabel: string; timeLabel: string } {
  const parsed = new Date(isoLocal);
  if (Number.isNaN(parsed.getTime())) return { dateLabel: "", timeLabel: "" };
  const tag = getIntlLocale(locale);
  const dateLabel = new Intl.DateTimeFormat(tag, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
  const timeLabel = new Intl.DateTimeFormat(tag, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(parsed);
  return { dateLabel, timeLabel };
}

export function buildDraftFromTemplate(templateSlug: string | undefined, locale: Locale): StudioDraftState {
  const tpl = (templateSlug ? getTemplateBySlug(templateSlug) : null) ?? TEMPLATES_CATALOG[0];
  const preview = getLocalizedPreview(tpl, locale);
  const suffix = Math.floor(100 + Math.random() * 900);
  return {
    id: null,
    slug: sanitizeSlug(`${tpl.preview.hostsLine}-${suffix}`),
    templateSlug: tpl.slug,
    title: `${preview.hostsLine} — ${tpl.name}`,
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
    hostNote: preview.note,
    monogram: preview.monogram,
    envelopeStyle: "wax-seal",
    schedule: [...preview.schedule],
    locale,
    secondaryLocale: null,
    published: false,
    whiteLabel: false,
    conciergeRequested: false,
  };
}

export function recordToDraftState(rec: InvitationRecord): StudioDraftState {
  return {
    id: rec.id,
    slug: rec.slug,
    templateSlug: rec.templateSlug,
    title: rec.title,
    hostsLine: rec.hostsLine,
    headline: rec.headline,
    eventDateIso: rec.eventDateIso,
    dateLabel: rec.dateLabel,
    timeLabel: rec.timeLabel,
    venueName: rec.venueName,
    venueCity: rec.venueCity,
    venueAddress: rec.venueAddress,
    mapsUrl: rec.mapsUrl,
    dressCode: rec.dressCode,
    hostNote: rec.hostNote,
    monogram: rec.monogram,
    envelopeStyle: rec.envelopeStyle,
    schedule: [...rec.schedule],
    locale: rec.locale,
    secondaryLocale: rec.secondaryLocale,
    published: rec.published,
    whiteLabel: rec.whiteLabel,
    conciergeRequested: rec.conciergeRequested,
    ...(rec.extras ? { extras: rec.extras } : {}),
  };
}

export function draftToExperienceData(draft: StudioDraftState): InviteExperienceData {
  const tpl = getTemplateBySlug(draft.templateSlug) ?? TEMPLATES_CATALOG[0];
  return {
    slug: draft.slug || tpl.slug,
    templateSlug: tpl.slug,
    templateName: tpl.name,
    palette: tpl.palette,
    ornament: tpl.ornament,
    waxColor: tpl.waxColor,
    envelopeBg: tpl.envelopeBg,
    envelopeStyle: draft.envelopeStyle,
    monogram: draft.monogram || tpl.preview.monogram,
    hostsLine: draft.hostsLine || tpl.preview.hostsLine,
    headline: draft.headline,
    eventDateIso: draft.eventDateIso,
    dateLabel: draft.dateLabel,
    timeLabel: draft.timeLabel,
    venueName: draft.venueName,
    venueCity: draft.venueCity,
    venueAddress: draft.venueAddress,
    mapsUrl: buildGoogleMapsUrl(draft.venueName, draft.venueCity, draft.mapsUrl),
    dressCode: draft.dressCode,
    note: draft.hostNote,
    schedule: draft.schedule,
    locale: draft.locale,
    secondaryLocale: draft.secondaryLocale,
    whiteLabel: draft.whiteLabel === true,
    photoLimit: draft.tier ? (getPricingTier(draft.tier)?.photoLimit ?? 0) : 500,
    isDemo: false,
    subEvents: draft.extras?.subEvents?.length ? draft.extras.subEvents : undefined,
    giftRegistry: draft.extras?.giftRegistry?.enabled ? draft.extras.giftRegistry : null,
    seatingLookupEnabled: Boolean(draft.extras?.seatingLookupEnabled && draft.extras?.guestList?.length),
    extraLocales: draft.extras?.extraLocales?.length ? draft.extras.extraLocales : undefined,
  };
}
