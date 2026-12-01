import LiveInvitePreviewCard from "@/components/home/LiveInvitePreviewCard";
import SparkGlyph from "@/components/home/SparkGlyph";
import MagneticPillLink from "@/components/motion/MagneticPillLink";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import type { ITranslation } from "@/translations/ITranslation";
import type { InvitationTemplate } from "@/types/invite.types";

interface TemplateDetailShowcaseProps {
  template: InvitationTemplate;
  locale: Locale;
  showcaseCopy: ITranslation["Showcase"];
}

export default function TemplateDetailShowcase({
  template,
  locale,
  showcaseCopy,
}: TemplateDetailShowcaseProps) {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
      <RevealOnScroll>
        <SpotlightCard coreClassName="p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--accent)]">
                <SparkGlyph className="h-2.5 w-2.5 text-[var(--accent)]" />
                {showcaseCopy.categories[template.category]} · {template.recommendedTier}
              </p>
              <h1 className="font-editorial mt-2 text-4xl font-semibold text-[var(--ink)] sm:text-5xl">
                {template.name}
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)]">
                {template.tagline[locale]}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[var(--ink-muted)]">
                <div className="flex items-center gap-1.5">
                  {[template.palette.surface, template.palette.accent, template.waxColor, template.envelopeBg].map(
                    (hex, i) => (
                      <span
                        key={`${hex}-${i}`}
                        className="h-4 w-4 rounded-full border border-[var(--border)]"
                        style={{ backgroundColor: hex }}
                      />
                    ),
                  )}
                </div>
                <span className="opacity-60">·</span>
                <span>{template.typographyMood}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticPillLink href={`${buildLocalizedPath("/studio", locale)}?template=${template.slug}`} variant="primary">
                {showcaseCopy.customizeCta}
              </MagneticPillLink>
            </div>
          </div>
        </SpotlightCard>
      </RevealOnScroll>

      <RevealOnScroll delay={0.1} className="mt-12">
        <LiveInvitePreviewCard template={template} locale={locale} />
      </RevealOnScroll>
    </section>
  );
}
