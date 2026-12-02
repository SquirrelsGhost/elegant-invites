// Needs accordion toggle state and smart auto-derivation handlers for effortless event details entry
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import StudioMoreOptionsPanel from "@/components/studio/StudioMoreOptionsPanel";
import LuxurySelect from "@/components/ui/LuxurySelect";
import { deriveMonogramFromHosts, formatDateLabelsFromIso, type StudioDraftState } from "@/components/studio/studioDraftHelper";
import type { StudioFormCopy } from "@/components/studio/studioFormCopy";
import { sanitizeSlug } from "@/lib/inviteUtils";
import { ALL_LOCALES, LOCALE_META, type Locale } from "@/lib/localeCatalog";

interface StudioBasicsStepProps {
  draft: StudioDraftState;
  formCopy: StudioFormCopy;
  onUpdate: (patch: Partial<StudioDraftState>) => void;
}

const INPUT_CLS = "w-full rounded-xl border border-[var(--border)] bg-transparent px-3.5 py-2.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]";
const LABEL_CLS = "mb-1.5 block text-xs font-semibold text-[var(--ink-muted)]";

export default function StudioBasicsStep({ draft, formCopy, onUpdate }: StudioBasicsStepProps) {
  const [showMore, setShowMore] = useState(false);
  const [manualSlug, setManualSlug] = useState(false);
  const [manualMono, setManualMono] = useState(false);

  function handleHostsChange(value: string) {
    const next: Partial<StudioDraftState> = { hostsLine: value, title: value };
    if (!manualMono && !draft.id) next.monogram = deriveMonogramFromHosts(value);
    if (!manualSlug && !draft.id) {
      const clean = sanitizeSlug(value);
      if (clean.length >= 3) next.slug = clean;
    }
    onUpdate(next);
  }

  function handleDateChange(rawLocal: string) {
    const iso = rawLocal ? `${rawLocal}:00` : "";
    const formatted = iso ? formatDateLabelsFromIso(iso, draft.locale) : { dateLabel: "", timeLabel: "" };
    onUpdate({
      eventDateIso: iso,
      ...(formatted.dateLabel ? { dateLabel: formatted.dateLabel } : {}),
      ...(formatted.timeLabel ? { timeLabel: formatted.timeLabel } : {}),
    });
  }

  function handleLocaleChange(nextLoc: Locale) {
    const formatted = draft.eventDateIso ? formatDateLabelsFromIso(draft.eventDateIso, nextLoc) : null;
    onUpdate({
      locale: nextLoc,
      secondaryLocale: draft.secondaryLocale === nextLoc ? null : draft.secondaryLocale,
      ...(formatted?.dateLabel ? { dateLabel: formatted.dateLabel, timeLabel: formatted.timeLabel } : {}),
    });
  }

  return (
    <div className="space-y-5">
      <div>
        <label className={LABEL_CLS}>{formCopy.hostsLabel}</label>
        <input value={draft.hostsLine} placeholder={formCopy.hostsPlaceholder} onChange={(e) => handleHostsChange(e.target.value)} className={INPUT_CLS} />
      </div>
      <div>
        <label className={LABEL_CLS}>{formCopy.headlineLabel}</label>
        <input value={draft.headline} placeholder={formCopy.headlinePlaceholder} onChange={(e) => onUpdate({ headline: e.target.value })} className={INPUT_CLS} />
      </div>
      <div>
        <label className={LABEL_CLS}>{formCopy.dateTimeLabel}</label>
        <input type="datetime-local" value={draft.eventDateIso.slice(0, 16)} onChange={(e) => handleDateChange(e.target.value)} className={INPUT_CLS} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={LABEL_CLS}>{formCopy.venueNameLabel}</label>
          <input value={draft.venueName} placeholder={formCopy.venueNamePlaceholder} onChange={(e) => onUpdate({ venueName: e.target.value })} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>{formCopy.venueCityLabel}</label>
          <input value={draft.venueCity} placeholder={formCopy.venueCityPlaceholder} onChange={(e) => onUpdate({ venueCity: e.target.value })} className={INPUT_CLS} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={LABEL_CLS}>{formCopy.languageLabel}</label>
          <LuxurySelect
            value={draft.locale}
            ariaLabel={formCopy.languageLabel}
            options={ALL_LOCALES.map((loc) => ({ value: loc, label: LOCALE_META[loc].nativeName, badge: loc }))}
            onChange={(loc) => handleLocaleChange(loc as Locale)}
          />
        </div>
        <div>
          <label className={LABEL_CLS}>{formCopy.bilingualLabel}</label>
          <LuxurySelect
            value={draft.secondaryLocale ?? ""}
            ariaLabel={formCopy.bilingualLabel}
            options={[
              { value: "", label: formCopy.bilingualNone },
              ...ALL_LOCALES.filter((l) => l !== draft.locale).map((l) => ({
                value: l,
                label: LOCALE_META[l].nativeName,
                badge: l,
              })),
            ]}
            onChange={(v) => onUpdate({ secondaryLocale: (v || null) as Locale | null })}
          />
        </div>
      </div>
      <div className="border-t border-[var(--border)] pt-4">
        <button
          type="button"
          onClick={() => setShowMore((prev) => !prev)}
          className="flex w-full cursor-pointer items-center justify-between text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          <span>{formCopy.moreOptionsToggle}</span>
          <ChevronDown className={`h-4 w-4 transition-transform ${showMore ? "rotate-180" : ""}`} />
        </button>
        {showMore && (
          <StudioMoreOptionsPanel
            draft={draft}
            formCopy={formCopy}
            onUpdate={onUpdate}
            onManualSlug={() => setManualSlug(true)}
            onManualMono={() => setManualMono(true)}
          />
        )}
      </div>
    </div>
  );
}
