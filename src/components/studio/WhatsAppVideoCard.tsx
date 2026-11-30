// Needs browser Canvas + MediaRecorder state to render and download the 9:16 WhatsApp teaser video
"use client";

import { useState } from "react";
import { Download, Film, Lock } from "lucide-react";
import type { StudioDraftState } from "@/components/studio/studioDraftHelper";
import { getTemplateBySlug, TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import { renderWhatsAppVideoTeaser } from "@/lib/videoTeaserRenderer";
import type { UpsellCopy } from "@/translations/upsellCopy";

interface WhatsAppVideoCardProps {
  draft: StudioDraftState;
  unlocked: boolean;
  copy: UpsellCopy;
}

export default function WhatsAppVideoCard({ draft, unlocked, copy }: WhatsAppVideoCardProps) {
  const [rendering, setRendering] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [ext, setExt] = useState("webm");
  const [error, setError] = useState<string | null>(null);

  const tpl = getTemplateBySlug(draft.templateSlug) ?? TEMPLATES_CATALOG[0];

  async function handleGenerate() {
    setRendering(true);
    setError(null);
    try {
      const res = await renderWhatsAppVideoTeaser({
        hostsLine: draft.hostsLine,
        headline: draft.headline,
        monogram: draft.monogram,
        dateLabel: draft.dateLabel,
        venueName: draft.venueName,
        venueCity: draft.venueCity,
        slug: draft.slug || tpl.slug,
        palette: tpl.palette,
      });
      setVideoUrl(res.blobUrl);
      setExt(res.ext);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate video.");
    } finally {
      setRendering(false);
    }
  }

  const addonCopy = copy.addons["whatsapp-video"];

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]">
            <Film className="h-4 w-4 text-[var(--accent)]" /> {addonCopy.name}
          </span>
          <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
            {unlocked ? copy.studioExtras.unlockedBadge : "+€25"}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-[var(--ink-muted)]">{addonCopy.desc}</p>
        {videoUrl && (
          <video src={videoUrl} controls playsInline className="mt-3 max-h-56 w-full rounded-xl border border-[var(--border)] object-contain" />
        )}
        {error && <p className="mt-2 text-xs text-amber-600">{error}</p>}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={rendering}
          onClick={() => void handleGenerate()}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-[var(--bg)]"
        >
          {!unlocked && <Lock className="h-3 w-3 opacity-80" />}
          <span>{rendering ? "Rendering 7s…" : "Generate 9:16 Video"}</span>
        </button>
        {videoUrl && unlocked && (
          <a
            href={videoUrl}
            download={`${draft.slug || "invite"}-whatsapp-teaser.${ext}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)]"
          >
            <Download className="h-3.5 w-3.5" /> Download
          </a>
        )}
      </div>
    </div>
  );
}
