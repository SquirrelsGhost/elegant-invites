import { ArrowRight, BookOpen, Clock } from "lucide-react";
import Link from "next/link";
import SectionHeading from "@/components/home/SectionHeading";
import type { ElegantBlogArticle } from "@/lib/seo/elegantBlogFeed";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";

interface BlogIndexSectionProps {
  articles: readonly ElegantBlogArticle[];
  locale: Locale;
}

export default function BlogIndexSection({ articles, locale }: BlogIndexSectionProps) {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <SectionHeading
        eyebrow="Editorial Journal"
        title="Celebration Etiquette & Digital Invitation Guides"
        subtitle="Field notes on live RSVP workflows, bilingual wedding suites, Kına & Sünnet traditions, and QR guest photo walls."
        align="center"
      />

      {articles.length === 0 ? (
        <div className="atelier-shell mt-14 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center sm:p-12">
          <h2 className="font-editorial text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
            Explore Curated Design Suites &amp; Event Passes
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)]">
            Browse 17 bespoke celebration suites for weddings, Kına nights, and Sünnet milestones — or compare transparent one-time event passes.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={buildLocalizedPath("/templates", locale)}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)] transition-opacity hover:opacity-90"
            >
              Browse 17 Suites
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={buildLocalizedPath("/pricing", locale)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            >
              View One-Time Passes
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <Link
              key={article.clusterKey}
              href={buildLocalizedPath(`/blog/${article.slug}`, locale)}
              className="atelier-shell group flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-colors hover:border-[var(--accent)] sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                    <BookOpen className="h-3.5 w-3.5" />
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readingTimeMin} min · {article.dayKey}
                  </span>
                </div>

                <h2 className="font-editorial mt-5 text-2xl leading-tight font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] sm:text-3xl">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">{article.excerpt}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink)]">
                <span>Read guide</span>
                <ArrowRight className="h-4 w-4 text-[var(--accent)] transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
