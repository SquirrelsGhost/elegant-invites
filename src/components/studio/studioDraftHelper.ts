import { getTemplateBySlug, TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import { buildGoogleMapsUrl, sanitizeSlug } from "@/lib/inviteUtils";
import type { Locale } from "@/lib/localeCatalog";
import type { CreateInvitationInput, InvitationRecord, InviteExperienceData } from "@/types/invite.types";

export interface StudioDraftState extends CreateInvitationInput {
  id: string | null;
  published: boolean;
}

export function buildDraftFromTemplate(templateSlug: string | undefined, locale: Locale): StudioDraftState {
  const tpl = (templateSlug ? getTemplateBySlug(templateSlug) : null) ?? TEMPLATES_CATALOG[0];
  const suffix = Math.floor(100 + Math.random() * 900);
  return {
    id: null,
    slug: sanitizeSlug(`${tpl.preview.hostsLine}-${suffix}`),
    templateSlug: tpl.slug,
    title: `${tpl.preview.hostsLine} — ${tpl.name}`,
    hostsLine: tpl.preview.hostsLine,
    headline: tpl.preview.headline,
    eventDateIso: tpl.preview.eventDateIso,
    dateLabel: tpl.preview.dateLabel,
    timeLabel: tpl.preview.timeLabel,
    venueName: tpl.preview.venueName,
    venueCity: tpl.preview.venueCity,
    venueAddress: tpl.preview.venueAddress,
    mapsUrl: tpl.preview.mapsUrl,
    dressCode: tpl.preview.dressCode,
    hostNote: tpl.preview.note,
    monogram: tpl.preview.monogram,
    envelopeStyle: "wax-seal",
    schedule: [...tpl.preview.schedule],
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
    isDemo: false,
  };
}
