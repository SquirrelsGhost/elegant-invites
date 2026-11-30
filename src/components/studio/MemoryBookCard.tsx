// Needs fetch() to combine live RSVPs & Photo Wall into a print-ready Memory Book PDF
"use client";

import { useState } from "react";
import { BookHeart, Lock } from "lucide-react";
import type { StudioDraftState } from "@/components/studio/studioDraftHelper";
import { getTemplateBySlug, TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import { openMemoryBookPrintWindow } from "@/lib/memoryBookBuilder";
import type { UpsellCopy } from "@/translations/upsellCopy";
import type { GuestPhotoMeta, RsvpSubmission } from "@/types/invite.types";

interface MemoryBookCardProps {
  draft: StudioDraftState;
  unlocked: boolean;
  copy: UpsellCopy;
}

export default function MemoryBookCard({ draft, unlocked, copy }: MemoryBookCardProps) {
  const [loading, setLoading] = useState(false);
  const tpl = getTemplateBySlug(draft.templateSlug) ?? TEMPLATES_CATALOG[0];
  const addonCopy = copy.addons["forever-archive"];

  async function handleExport() {
    if (!draft.id || !unlocked) return;
    setLoading(true);
    try {
      const [rsvpRes, photoRes] = await Promise.all([
        fetch(`/api/studio/invitations/${draft.id}/rsvps`).then((r) => r.json() as Promise<{ data?: { rsvps: RsvpSubmission[] } }>),
        fetch(`/api/studio/invitations/${draft.id}/photos`).then((r) => r.json() as Promise<{ data?: { photos: GuestPhotoMeta[] } }>),
      ]);
      openMemoryBookPrintWindow({
        hostsLine: draft.hostsLine,
        headline: draft.headline,
        dateLabel: draft.dateLabel,
        venueName: draft.venueName,
        venueCity: draft.venueCity,
        palette: tpl.palette,
        rsvps: rsvpRes.data?.rsvps ?? [],
        photos: photoRes.data?.photos ?? [],
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]">
            <BookHeart className="h-4 w-4 text-[var(--accent)]" /> {addonCopy.name}
          </span>
          <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
            {unlocked ? copy.studioExtras.unlockedBadge : "+€29"}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-[var(--ink-muted)]">{addonCopy.desc}</p>
      </div>

      <button
        type="button"
        disabled={loading || !unlocked || !draft.id}
        onClick={() => void handleExport()}
        className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-[var(--bg)] disabled:cursor-not-allowed disabled:opacity-55"
      >
        {!unlocked && <Lock className="h-3 w-3" />}
        <span>{loading ? "Building Book…" : unlocked ? "Export Memory Book PDF" : "Unlock Archive & Book (€29)"}</span>
      </button>
    </div>
  );
}
