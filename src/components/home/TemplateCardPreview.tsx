import Link from "next/link";
import EnvelopeCurtain from "@/components/home/EnvelopeCurtain";
import SuiteCover from "@/components/home/themes/SuiteCover";
import SuiteFaceArt from "@/components/home/themes/SuiteFaceArt";
import { getSuiteFace } from "@/components/home/themes/suiteFaces";
import TemplateOrnamentSvg from "@/components/invite/TemplateOrnamentSvg";
import { getLocalizedPreview } from "@/data/previews/getLocalizedPreview";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import type { InvitationTemplate } from "@/types/invite.types";

interface TemplateCardPreviewProps {
  tpl: InvitationTemplate;
  locale: Locale;
  categoryLabel: string;
  delay: number;
}

/** The miniature invitation at the top of a suite card; signature suites wear their real theme. */
export default function TemplateCardPreview({ tpl, locale, categoryLabel, delay }: TemplateCardPreviewProps) {
  const face = getSuiteFace(tpl.slug);
  const preview = getLocalizedPreview(tpl, locale);
  const accent = face?.accent ?? tpl.palette.accent;

  return (
    <Link
      href={buildLocalizedPath(`/i/${tpl.slug}`, locale)}
      className="group/card relative block overflow-hidden rounded-[1.4rem] border p-5 text-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-1"
      style={{
        backgroundColor: tpl.palette.surface,
        color: face?.ink ?? tpl.palette.ink,
        borderColor: face?.frame ?? tpl.palette.border,
      }}
    >
      {face && <SuiteFaceArt kind={face.kind} />}
      <span aria-hidden="true" className="foil-shimmer pointer-events-none absolute inset-0" />
      {face ? (
        <SuiteCover kind={face.kind} delay={delay} />
      ) : (
        <EnvelopeCurtain envelopeBg={tpl.envelopeBg} waxColor={tpl.waxColor} accent={tpl.palette.accent} delay={delay} />
      )}

      <div className="relative">
        {face ? (
          <span className="block text-[9px] font-semibold uppercase tracking-[0.22em] opacity-80">{categoryLabel}</span>
        ) : (
          <div className="flex items-center justify-between text-[9px] font-semibold uppercase tracking-[0.22em] opacity-75">
            <span>{categoryLabel}</span>
            <span
              className="hx-wax h-3.5 w-3.5 rounded-full border shadow-2xs"
              style={{ backgroundColor: tpl.waxColor, borderColor: tpl.palette.accent, color: tpl.waxColor }}
            />
          </div>
        )}

        <div className="mt-3 flex h-7 justify-center">
          {!face && <TemplateOrnamentSvg style={tpl.ornament} accent={accent} className="hx-ornament-hover h-7 w-16" />}
        </div>

        <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.26em]" style={{ color: accent }}>
          {preview.monogram}
        </span>
        <p className={`font-editorial mt-2 text-2xl leading-tight ${face ? "font-medium" : "font-semibold"}`}>
          <span className={face ? `hx-foil-text ${face.nameClass}` : undefined}>{preview.hostsLine}</span>
        </p>
        <p className="mt-1 text-[11px] opacity-75">{preview.dateLabel}</p>
      </div>
    </Link>
  );
}
