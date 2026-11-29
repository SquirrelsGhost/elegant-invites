// Needs controlled form inputs to edit and save luxury invitations in real time
"use client";

import Link from "next/link";
import { ExternalLink, Sparkles } from "lucide-react";
import StudioPassBar from "@/components/studio/StudioPassBar";
import StudioScheduleEditor from "@/components/studio/StudioScheduleEditor";
import StudioTemplatePicker from "@/components/studio/StudioTemplatePicker";
import type { StudioDraftState } from "@/components/studio/studioDraftHelper";
import { sanitizeSlug } from "@/lib/inviteUtils";
import type { Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import type { EventPassOrder } from "@/types/billing.types";
import type { EnvelopeStyle, PricingTierId } from "@/types/invite.types";

interface StudioEditorFormProps {
  draft: StudioDraftState;
  activePassTier: PricingTierId | null;
  availablePasses: readonly EventPassOrder[];
  isAdminOrDev: boolean;
  canPublish: boolean;
  canWhiteLabel: boolean;
  saving: boolean;
  statusMsg: string | null;
  copy: ITranslation["Studio"];
  onChange: (next: StudioDraftState) => void;
  onSave: (publish: boolean) => void;
  onSaveBeforeCheckout: () => Promise<string | null>;
}

const INPUT_CLS = "w-full rounded-xl border border-[var(--border)] bg-transparent px-3.5 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]";
const LABEL_CLS = "block text-xs font-semibold text-[var(--ink-muted)] mb-1";

export default function StudioEditorForm({
  draft,
  activePassTier,
  availablePasses,
  isAdminOrDev,
  canPublish,
  canWhiteLabel,
  saving,
  statusMsg,
  copy,
  onChange,
  onSave,
  onSaveBeforeCheckout,
}: StudioEditorFormProps) {
  function patch<K extends keyof StudioDraftState>(key: K, value: StudioDraftState[K]) {
    onChange({ ...draft, [key]: value });
  }

  return (
    <div className="space-y-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <StudioTemplatePicker selectedSlug={draft.templateSlug} onSelect={(s) => patch("templateSlug", s)} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={LABEL_CLS}>Hosts / Couple Line</label>
          <input value={draft.hostsLine} onChange={(e) => patch("hostsLine", e.target.value)} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>Monogram (Crest)</label>
          <input value={draft.monogram} maxLength={16} onChange={(e) => patch("monogram", e.target.value)} className={INPUT_CLS} />
        </div>
      </div>

      <div>
        <label className={LABEL_CLS}>Custom URL Slug (/i/{draft.slug || "your-names"})</label>
        <input
          value={draft.slug}
          onChange={(e) => patch("slug", sanitizeSlug(e.target.value))}
          className={INPUT_CLS}
        />
      </div>

      <div>
        <label className={LABEL_CLS}>Invitation Headline</label>
        <input value={draft.headline} onChange={(e) => patch("headline", e.target.value)} className={INPUT_CLS} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className={LABEL_CLS}>Countdown ISO Date</label>
          <input
            type="datetime-local"
            value={draft.eventDateIso.slice(0, 16)}
            onChange={(e) => patch("eventDateIso", e.target.value ? `${e.target.value}:00` : "")}
            className={INPUT_CLS}
          />
        </div>
        <div>
          <label className={LABEL_CLS}>Display Date</label>
          <input value={draft.dateLabel} onChange={(e) => patch("dateLabel", e.target.value)} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>Display Time</label>
          <input value={draft.timeLabel} onChange={(e) => patch("timeLabel", e.target.value)} className={INPUT_CLS} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={LABEL_CLS}>Venue Name</label>
          <input value={draft.venueName} onChange={(e) => patch("venueName", e.target.value)} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>City & Country</label>
          <input value={draft.venueCity} onChange={(e) => patch("venueCity", e.target.value)} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>Street Address</label>
          <input value={draft.venueAddress} onChange={(e) => patch("venueAddress", e.target.value)} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>Google Maps HTTPS URL (optional)</label>
          <input value={draft.mapsUrl} onChange={(e) => patch("mapsUrl", e.target.value)} placeholder="https://maps.google.com/..." className={INPUT_CLS} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={LABEL_CLS}>Dress Code</label>
          <input value={draft.dressCode} onChange={(e) => patch("dressCode", e.target.value)} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>Envelope Style</label>
          <select value={draft.envelopeStyle} onChange={(e) => patch("envelopeStyle", e.target.value as EnvelopeStyle)} className={INPUT_CLS}>
            <option value="wax-seal">Wax Seal Crest</option>
            <option value="ribbon">Silk Ribbon</option>
            <option value="minimal">Blind Embossed</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={LABEL_CLS}>Primary Language</label>
          <select value={draft.locale} onChange={(e) => patch("locale", e.target.value as Locale)} className={INPUT_CLS}>
            <option value="EN">English (EN)</option>
            <option value="DE">Deutsch (DE)</option>
            <option value="TR">Türkçe (TR)</option>
          </select>
        </div>
        <div>
          <label className={LABEL_CLS}>Bilingual Switcher (Optional)</label>
          <select
            value={draft.secondaryLocale ?? ""}
            onChange={(e) => patch("secondaryLocale", (e.target.value || null) as Locale | null)}
            className={INPUT_CLS}
          >
            <option value="">Single Language</option>
            {(["EN", "DE", "TR"] as const).filter((l) => l !== draft.locale).map((l) => (
              <option key={l} value={l}>+ {l}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={LABEL_CLS}>Guest Note</label>
        <textarea rows={2} value={draft.hostNote} onChange={(e) => patch("hostNote", e.target.value)} className={INPUT_CLS} />
      </div>

      <StudioScheduleEditor items={draft.schedule} onChange={(s) => patch("schedule", s)} />

      <div className="space-y-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4 text-xs">
        <label className="flex items-center gap-2.5">
          <input
            type="checkbox"
            disabled={!canWhiteLabel}
            checked={draft.whiteLabel === true}
            onChange={(e) => patch("whiteLabel", e.target.checked)}
          />
          <span>{copy.whiteLabelToggle}</span>
        </label>
        <label className="flex items-center gap-2.5">
          <input
            type="checkbox"
            disabled={!canWhiteLabel}
            checked={draft.conciergeRequested === true}
            onChange={(e) => patch("conciergeRequested", e.target.checked)}
          />
          <span className="inline-flex items-center gap-1"><Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" /> {copy.conciergeToggle}</span>
        </label>
      </div>

      <StudioPassBar
        activePassTier={activePassTier}
        availablePasses={availablePasses}
        isAdminOrDev={isAdminOrDev}
        templateSlug={draft.templateSlug}
        invitationId={draft.id ?? null}
        saving={saving}
        onPublish={() => onSave(true)}
        onSaveBeforeCheckout={onSaveBeforeCheckout}
      />

      {statusMsg && <p className="text-xs font-medium text-[var(--accent)]">{statusMsg}</p>}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={saving}
          onClick={() => onSave(false)}
          className="cursor-pointer rounded-full border border-[var(--border)] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--ink)] hover:border-[var(--accent)]"
        >
          {saving ? "…" : copy.saveDraft}
        </button>

        {canPublish && (
          <button
            type="button"
            disabled={saving}
            onClick={() => onSave(true)}
            className="cursor-pointer rounded-full bg-[var(--accent)] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-ink)]"
          >
            {saving ? "…" : copy.publishLive}
          </button>
        )}

        {draft.published && draft.slug && (
          <Link
            href={`/i/${draft.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
          >
            Open /i/{draft.slug} <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
