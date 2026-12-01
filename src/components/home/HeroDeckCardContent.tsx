// Needs Framer Motion for the seal stamp that lands whenever this suite comes to the front of the deck
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SparkGlyph from "@/components/home/SparkGlyph";
import SuiteNames from "@/components/home/themes/SuiteNames";
import type { SuiteFace } from "@/components/home/themes/suiteFaces";
import TemplateOrnamentSvg from "@/components/invite/TemplateOrnamentSvg";
import { getLocalizedPreview } from "@/data/previews/getLocalizedPreview";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import type { InvitationTemplate } from "@/types/invite.types";

interface HeroDeckCardContentProps {
  suite: InvitationTemplate;
  locale: Locale;
  active: boolean;
  face: SuiteFace | null;
  previewCta: string;
  customizeCta: string;
}

const CTA_CLS = "rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em]";

export default function HeroDeckCardContent({ suite, locale, active, face, previewCta, customizeCta }: HeroDeckCardContentProps) {
  const { palette } = suite;
  const preview = getLocalizedPreview(suite, locale);
  const ink = face?.ink ?? palette.ink;
  const accent = face?.accent ?? palette.accent;

  return (
    <div className={`relative transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`} style={{ color: ink }}>
      {!face && (
        <>
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={active ? { scale: [1.9, 0.9, 1], rotate: [-24, 4, 0] } : { scale: 0.86, rotate: 0 }}
            transition={{ duration: 0.75, delay: active ? 0.25 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mb-3 flex h-7 w-7 items-center justify-center rounded-full border text-[9px] font-semibold uppercase tracking-widest shadow-xs"
            style={{ backgroundColor: suite.waxColor, borderColor: `${palette.accent}99`, color: "#FAF5EB" }}
          >
            {preview.monogram.slice(0, 2)}
          </motion.span>
          <div className="flex justify-center">
            <TemplateOrnamentSvg
              key={active ? "drawn" : "resting"}
              style={suite.ornament}
              accent={palette.accent}
              className="h-8 w-22"
              animated={active}
            />
          </div>
        </>
      )}

      <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.28em]" style={{ color: accent }}>
        {face ? suite.name : `${preview.monogram} · ${suite.name}`}
      </p>

      {face ? (
        <h2 className="font-editorial mt-4 text-[2.7rem] font-medium leading-[1.02]">
          <SuiteNames hostsLine={preview.hostsLine} stacked nameClassName={`hx-foil-text ${face.nameClass}`} ampColor={accent} />
        </h2>
      ) : (
        <h2 className="font-editorial mt-3 text-4xl font-semibold leading-[1.08]">{preview.hostsLine}</h2>
      )}
      <p className={face ? "font-editorial mx-auto mt-3 max-w-[15rem] text-[15px] italic leading-snug opacity-85" : "mt-3 text-xs leading-relaxed opacity-80"}>
        {preview.headline}
      </p>

      <div className="mx-auto my-5 flex items-center justify-center gap-2">
        <span className="h-px w-8" style={{ backgroundColor: accent, opacity: 0.55 }} />
        <SparkGlyph className="h-2.5 w-2.5" style={{ color: accent }} />
        <span className="h-px w-8" style={{ backgroundColor: accent, opacity: 0.55 }} />
      </div>

      <p className="text-sm font-semibold">{preview.dateLabel}</p>
      <p className="mt-1 text-xs opacity-75">
        {preview.venueName} · {preview.venueCity}
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link
          href={buildLocalizedPath(`/i/${suite.slug}`, locale)}
          className={`${CTA_CLS} inline-flex items-center gap-1.5 transition-transform duration-300 hover:-translate-y-0.5`}
          style={{ backgroundColor: accent, color: face?.onAccent ?? "#FFFFFF" }}
        >
          <span>{previewCta}</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
        </Link>
        <Link
          href={`${buildLocalizedPath("/studio", locale)}?template=${suite.slug}`}
          className={`${CTA_CLS} border transition-colors hover:opacity-80 ${face ? "backdrop-blur-sm" : ""}`}
          style={{
            borderColor: face?.frame ?? palette.border,
            color: ink,
            backgroundColor: face ? `color-mix(in srgb, ${face.onAccent} 55%, transparent)` : undefined,
          }}
        >
          {customizeCta}
        </Link>
      </div>
    </div>
  );
}
