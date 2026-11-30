// Needs replay key state to restart the live embedded signature invitation intro
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import type { InvitationTemplate } from "@/types/invite.types";

interface LiveInvitePreviewCardProps {
  template: InvitationTemplate;
  locale?: Locale;
}

const PREVIEW_BAR_COPY: Record<Locale, { label: string; replay: string; fullScreen: string }> = {
  EN: { label: "Interactive Mobile Preview", replay: "Replay", fullScreen: "Full Screen" },
  DE: { label: "Interaktive Mobil-Vorschau", replay: "Neu starten", fullScreen: "Vollbild" },
  TR: { label: "Canlı Mobil Önizleme", replay: "Tekrar Oynat", fullScreen: "Tam Ekran" },
  AR: { label: "معاينة تفاعلية للجوال", replay: "إعادة التشغيل", fullScreen: "شاشة كاملة" },
  FR: { label: "Aperçu mobile interactif", replay: "Rejouer", fullScreen: "Plein écran" },
  ES: { label: "Vista previa móvil", replay: "Repetir", fullScreen: "Pantalla completa" },
  IT: { label: "Anteprima mobile interattiva", replay: "Rivedi", fullScreen: "Schermo intero" },
  NL: { label: "Interactieve mobiele preview", replay: "Opnieuw", fullScreen: "Volledig scherm" },
  RU: { label: "Живой мобильный предпросмотр", replay: "Повторить", fullScreen: "На весь экран" },
  PL: { label: "Interaktywny podgląd", replay: "Odtwórz ponownie", fullScreen: "Pełny ekran" },
  PT: { label: "Prévia móvel interativa", replay: "Repetir", fullScreen: "Ecrã inteiro" },
  SQ: { label: "Pamje interaktive në celular", replay: "Riluaj", fullScreen: "Ekran i plotë" },
};

export default function LiveInvitePreviewCard({
  template,
  locale = "EN",
}: LiveInvitePreviewCardProps) {
  const [replayKey, setReplayKey] = useState(0);
  const copy = PREVIEW_BAR_COPY[locale] ?? PREVIEW_BAR_COPY.EN;
  const demoHref = buildLocalizedPath(`/i/${template.slug}`, locale);

  return (
    <div className="mx-auto max-w-[400px] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs shadow-xs">
        <span className="font-medium text-[var(--ink-muted)]">{copy.label}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] px-3 py-1 text-[11px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            <RotateCcw className="h-3 w-3" strokeWidth={1.7} />
            <span>{copy.replay}</span>
          </button>
          <Link
            href={demoHref}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--ink)] px-3 py-1 text-[11px] font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
          >
            <span>{copy.fullScreen}</span>
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.7} />
          </Link>
        </div>
      </div>

      <div className="rounded-[3rem] bg-gradient-to-b from-[#332d26] via-[#1c1915] to-[#110f0d] p-[6px] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)] ring-1 ring-white/15">
        <div className="relative rounded-[2.65rem] bg-[#100e0c] p-2.5 pt-6">
          <div
            aria-hidden="true"
            className="mx-auto mb-2.5 h-4 w-24 rounded-full bg-[#1c1915] ring-1 ring-white/10"
          />
          <iframe
            key={replayKey}
            src={`${demoHref}?embed=1`}
            title={template.name}
            className="h-[720px] w-full rounded-[2rem] border-0 bg-black"
          />
        </div>
      </div>
    </div>
  );
}
