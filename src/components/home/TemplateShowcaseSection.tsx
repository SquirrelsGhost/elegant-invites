import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import TemplateCatalogGrid from "@/components/home/TemplateCatalogGrid";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import { TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import type { ITranslation } from "@/translations/ITranslation";

interface TemplateShowcaseSectionProps {
  locale: Locale;
  copy: ITranslation["Showcase"];
  limit?: number;
  showFilters?: boolean;
}

export default function TemplateShowcaseSection({
  locale,
  copy,
  limit = TEMPLATES_CATALOG.length,
  showFilters = false,
}: TemplateShowcaseSectionProps) {
  const items = TEMPLATES_CATALOG.slice(0, limit);

  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} />
        {limit < TEMPLATES_CATALOG.length && (
          <RevealOnScroll delay={0.35} yOffset={14} className="shrink-0">
            <Link
              href={buildLocalizedPath("/templates", locale)}
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-[0_14px_30px_-18px_rgba(169,129,67,0.7)]"
            >
              <span>{copy.allTemplatesCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
            </Link>
          </RevealOnScroll>
        )}
      </div>

      <TemplateCatalogGrid locale={locale} items={items} copy={copy} showFilters={showFilters} />
    </section>
  );
}
