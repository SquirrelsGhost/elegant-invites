// Needs Framer Motion layout animation, the in-view 3D rise and SpotlightCard hover physics per suite card
"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import TemplateCardPreview from "@/components/home/TemplateCardPreview";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import type { ITranslation } from "@/translations/ITranslation";
import type { InvitationTemplate } from "@/types/invite.types";

interface TemplateCardItemProps {
  tpl: InvitationTemplate;
  locale: Locale;
  copy: ITranslation["Showcase"];
  index: number;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CARD_RISE: Variants = {
  hidden: { opacity: 0, y: 64, rotateX: 18, scale: 0.94 },
  shown: (delay: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: { duration: 1.05, delay, ease: EDITORIAL_EASE },
  }),
  gone: { opacity: 0, scale: 0.96, transition: { duration: 0.3 } },
};

export default function TemplateCardItem({ tpl, locale, copy, index }: TemplateCardItemProps) {
  const delay = (index % 3) * 0.12;

  return (
    <motion.article
      layout
      variants={CARD_RISE}
      custom={delay}
      initial="hidden"
      whileInView="shown"
      exit="gone"
      viewport={{ once: true, amount: 0.18 }}
      style={{ transformPerspective: 1100, transformOrigin: "50% 100%" }}
      className="h-full"
    >
      <SpotlightCard className="h-full" coreClassName="flex flex-col justify-between p-5">
        <div>
          <TemplateCardPreview tpl={tpl} locale={locale} categoryLabel={copy.categories[tpl.category]} delay={delay} />

          <div className="mt-5 flex items-center justify-between gap-2">
            <h3 className="font-editorial text-2xl font-semibold text-[var(--ink)]">{tpl.name}</h3>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)]/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              {tpl.recommendedTier}
            </span>
          </div>

          <div className="mt-2 flex items-center gap-2">
            <div className="flex items-center -space-x-1">
              {[tpl.palette.surface, tpl.palette.accent, tpl.envelopeBg].map((hex, i) => (
                <span
                  key={`${hex}-${i}`}
                  className="h-3.5 w-3.5 rounded-full border border-[var(--border)]"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
            <span className="text-[11px] font-medium text-[var(--ink-muted)]">{tpl.typographyMood}</span>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-muted)]">{tpl.tagline[locale]}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-1.5">
          <Link
            href={buildLocalizedPath(`/templates/${tpl.slug}`, locale)}
            className="flex-1 whitespace-nowrap rounded-full border border-[var(--border)] px-2.5 py-2 text-center text-[11px] font-semibold uppercase tracking-wider text-[var(--ink)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]"
          >
            {copy.previewCta}
          </Link>
          <Link
            href={buildLocalizedPath(`/i/${tpl.slug}`, locale)}
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[var(--border)] px-2.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]"
          >
            <span>Demo</span>
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} />
          </Link>
          <Link
            href={`${buildLocalizedPath("/studio", locale)}?template=${tpl.slug}`}
            className="flex-1 whitespace-nowrap rounded-full bg-[var(--ink)] px-2.5 py-2 text-center text-[11px] font-semibold uppercase tracking-wider text-[var(--bg)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-10px_rgba(23,20,17,0.6)]"
          >
            {copy.customizeCta}
          </Link>
        </div>
      </SpotlightCard>
    </motion.article>
  );
}
