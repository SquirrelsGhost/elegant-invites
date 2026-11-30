// Needs click handler to open the printable QR table cards & menu sheets window
"use client";

import { useState } from "react";
import { Lock, Printer } from "lucide-react";
import type { StudioDraftState } from "@/components/studio/studioDraftHelper";
import { getTemplateBySlug, TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import { SITE_ORIGIN } from "@/lib/constants";
import { openPrintSuiteWindow } from "@/lib/printSuiteRenderer";
import type { UpsellCopy } from "@/translations/upsellCopy";

interface PrintSuiteCardProps {
  draft: StudioDraftState;
  unlocked: boolean;
  copy: UpsellCopy;
}

export default function PrintSuiteCard({ draft, unlocked, copy }: PrintSuiteCardProps) {
  const [opening, setOpening] = useState(false);
  const tpl = getTemplateBySlug(draft.templateSlug) ?? TEMPLATES_CATALOG[0];
  const addonCopy = copy.addons["print-suite"];
  const slug = draft.slug || tpl.slug;

  async function handlePrint() {
    setOpening(true);
    try {
      await openPrintSuiteWindow({
        hostsLine: draft.hostsLine,
        monogram: draft.monogram,
        dateLabel: draft.dateLabel,
        venueName: draft.venueName,
        venueCity: draft.venueCity,
        slug,
        palette: tpl.palette,
        schedule: draft.schedule,
        inviteUrl: `${SITE_ORIGIN}/i/${slug}`,
        photoWallUrl: `${SITE_ORIGIN}/i/${slug}/photos`,
      });
    } finally {
      setOpening(false);
    }
  }

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]">
            <Printer className="h-4 w-4 text-[var(--accent)]" /> {addonCopy.name}
          </span>
          <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
            {unlocked ? copy.studioExtras.unlockedBadge : "+€19"}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-[var(--ink-muted)]">{addonCopy.desc}</p>
      </div>

      <button
        type="button"
        disabled={opening || !unlocked}
        onClick={() => void handlePrint()}
        className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-[var(--bg)] disabled:cursor-not-allowed disabled:opacity-55"
      >
        {!unlocked && <Lock className="h-3 w-3" />}
        <span>{opening ? "Preparing…" : unlocked ? "Open Print Suite PDF" : "Unlock Add-On Above (€19)"}</span>
      </button>
    </div>
  );
}
