// Needs copy-link feedback state and interactive pass/publish actions
"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, ExternalLink, MessageCircle, Sparkles } from "lucide-react";
import StudioDeleteButton from "@/components/studio/StudioDeleteButton";
import StudioPassBar from "@/components/studio/StudioPassBar";
import type { StudioDraftState } from "@/components/studio/studioDraftHelper";
import type { StudioFormCopy } from "@/components/studio/studioFormCopy";
import type { Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import type { EventPassOrder } from "@/types/billing.types";
import type { PricingTierId } from "@/types/invite.types";

interface StudioPublishStepProps {
  draft: StudioDraftState;
  locale: Locale;
  activePassTier: PricingTierId | null;
  availablePasses: readonly EventPassOrder[];
  isAdminOrDev: boolean;
  canPublish: boolean;
  canWhiteLabel: boolean;
  saving: boolean;
  statusMsg: string | null;
  copy: ITranslation["Studio"];
  formCopy: StudioFormCopy;
  onUpdate: (patch: Partial<StudioDraftState>) => void;
  onSave: (publish: boolean) => void;
  onSaveBeforeCheckout: () => Promise<string | null>;
  onDelete: () => Promise<void>;
}

export default function StudioPublishStep({
  draft,
  locale,
  activePassTier,
  availablePasses,
  isAdminOrDev,
  canPublish,
  canWhiteLabel,
  saving,
  statusMsg,
  copy,
  formCopy,
  onUpdate,
  onSave,
  onSaveBeforeCheckout,
  onDelete,
}: StudioPublishStepProps) {
  const [copied, setCopied] = useState(false);

  async function copyShareLink() {
    const url = `${window.location.origin}/i/${draft.slug}`;
    await navigator.clipboard?.writeText(url).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function shareWhatsApp() {
    const url = `${window.location.origin}/i/${draft.slug}`;
    const text = encodeURIComponent(`${draft.hostsLine} — ${url}`);
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-editorial text-xl font-semibold text-[var(--ink)]">{draft.hostsLine || formCopy.summaryReadyTitle}</p>
            <p className="mt-0.5 text-xs text-[var(--ink-muted)]">/i/{draft.slug || "your-event"}</p>
          </div>
          <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
            {draft.published ? copy.publishedBadge : copy.draftBadge}
          </span>
        </div>
        <p className="mt-2 text-xs text-[var(--ink-muted)]">{formCopy.summaryReadyHint}</p>

        {draft.published && draft.slug && (
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => void copyShareLink()} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]">
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? formCopy.copiedLabel : copy.copyLink}</span>
            </button>
            <button type="button" onClick={shareWhatsApp} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]">
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{copy.shareWhatsApp}</span>
            </button>
            <Link href={`/i/${draft.slug}`} target="_blank" className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-ink)]">
              <span>{formCopy.openLiveLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>

      <StudioPassBar
        locale={locale}
        activePassTier={activePassTier}
        availablePasses={availablePasses}
        isAdminOrDev={isAdminOrDev}
        templateSlug={draft.templateSlug}
        invitationId={draft.id ?? null}
        hasSecondaryLocale={draft.secondaryLocale !== null}
        saving={saving}
        onPublish={() => onSave(true)}
        onSaveBeforeCheckout={onSaveBeforeCheckout}
      />

      {canWhiteLabel && (
        <div className="space-y-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4 text-xs">
          <label className="flex items-center gap-2.5">
            <input type="checkbox" checked={draft.whiteLabel === true} onChange={(e) => onUpdate({ whiteLabel: e.target.checked })} />
            <span>{copy.whiteLabelToggle}</span>
          </label>
          <label className="flex items-center gap-2.5">
            <input type="checkbox" checked={draft.conciergeRequested === true} onChange={(e) => onUpdate({ conciergeRequested: e.target.checked })} />
            <span className="inline-flex items-center gap-1"><Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" /> {copy.conciergeToggle}</span>
          </label>
        </div>
      )}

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

        {draft.id && <StudioDeleteButton disabled={saving} onDelete={onDelete} />}
      </div>
    </div>
  );
}
