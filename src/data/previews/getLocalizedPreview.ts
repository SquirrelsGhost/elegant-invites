import { PREVIEW_PATCH_AR } from "@/data/previews/ar";
import { PREVIEW_PATCH_DE } from "@/data/previews/de";
import { PREVIEW_PATCH_EN } from "@/data/previews/en";
import { PREVIEW_PATCH_ES } from "@/data/previews/es";
import { PREVIEW_PATCH_FR } from "@/data/previews/fr";
import { PREVIEW_PATCH_IT } from "@/data/previews/it";
import { PREVIEW_PATCH_NL } from "@/data/previews/nl";
import { PREVIEW_PATCH_PL } from "@/data/previews/pl";
import { PREVIEW_PATCH_PT } from "@/data/previews/pt";
import { PREVIEW_PATCH_RU } from "@/data/previews/ru";
import { PREVIEW_PATCH_SQ } from "@/data/previews/sq";
import { PREVIEW_PATCH_TR } from "@/data/previews/tr";
import type { LocalizedPreviewPatch } from "@/data/previews/types";
import { getIntlLocale, type Locale } from "@/lib/localeCatalog";
import type { InvitationPreviewData, InvitationTemplate } from "@/types/invite.types";

const PATCHES_BY_LOCALE: Record<Locale, Record<string, LocalizedPreviewPatch>> = {
  EN: PREVIEW_PATCH_EN,
  DE: PREVIEW_PATCH_DE,
  TR: PREVIEW_PATCH_TR,
  AR: PREVIEW_PATCH_AR,
  FR: PREVIEW_PATCH_FR,
  ES: PREVIEW_PATCH_ES,
  IT: PREVIEW_PATCH_IT,
  NL: PREVIEW_PATCH_NL,
  RU: PREVIEW_PATCH_RU,
  PL: PREVIEW_PATCH_PL,
  PT: PREVIEW_PATCH_PT,
  SQ: PREVIEW_PATCH_SQ,
};

function formatUtcDateLabel(eventDateIso: string, locale: Locale, fallback: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(eventDateIso);
  if (!match) return fallback;
  const utcDate = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat(getIntlLocale(locale), {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(utcDate);
}

export function getLocalizedPreview(tpl: InvitationTemplate, locale: Locale): InvitationPreviewData {
  const base = tpl.preview;
  const patch = PATCHES_BY_LOCALE[locale]?.[tpl.slug] ?? PATCHES_BY_LOCALE.EN[tpl.slug];
  const dateLabel = formatUtcDateLabel(base.eventDateIso, locale, base.dateLabel);

  if (!patch) {
    return { ...base, dateLabel, schedule: [...base.schedule] };
  }

  return {
    ...base,
    hostsLine: patch.hostsLine ?? base.hostsLine,
    headline: patch.headline,
    dateLabel,
    timeLabel: patch.timeLabel,
    venueCity: patch.venueCity ?? base.venueCity,
    dressCode: patch.dressCode,
    note: patch.note,
    schedule: [...patch.schedule],
  };
}
