import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";
import JsonLdScript from "@/components/seo/JsonLdScript";
import { BRAND_NAME } from "@/lib/constants";
import type { ElegantBlogArticle } from "@/lib/seo/elegantBlogFeed";
import { CANONICAL_ORIGIN, buildLocalizedPath, localizedUrl, type Locale } from "@/lib/seoLocales";

interface BlogArticleViewProps {
  article: ElegantBlogArticle;
  locale: Locale;
  urlLocale: Locale | null;
}

export default function BlogArticleView({ article, locale, urlLocale }: BlogArticleViewProps) {
  const canonicalUrl = localizedUrl(`/blog/${article.slug}`, urlLocale);
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    inLanguage: article.lang,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    author: { "@type": "Organization", name: BRAND_NAME, url: CANONICAL_ORIGIN },
    publisher: { "@type": "Organization", name: BRAND_NAME, url: CANONICAL_ORIGIN },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: CANONICAL_ORIGIN },
      { "@type": "ListItem", position: 2, name: "Journal", item: localizedUrl("/blog", urlLocale) },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };
  const faqLd =
    article.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }
      : null;

  return (
    <article className="relative mx-auto max-w-4xl px-5 py-16 sm:py-24">
      <JsonLdScript data={articleLd} />
      <JsonLdScript data={breadcrumbLd} />
      {faqLd && <JsonLdScript data={faqLd} />}

      <Link
        href={buildLocalizedPath("/blog", locale)}
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)] transition-opacity hover:opacity-80"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Journal
      </Link>

      <header className="mt-6 border-b border-[var(--border)] pb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--ink-muted)]">
          <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {article.readingTimeMin} min read · {article.dayKey}
          </span>
        </div>

        <h1 className="font-editorial mt-5 text-3xl leading-[1.12] font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
          {article.title}
        </h1>
        {article.excerpt && (
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">{article.excerpt}</p>
        )}
      </header>

      {article.takeaways.length > 0 && (
        <aside className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">Key Takeaways</p>
          <ul className="mt-3 space-y-2.5">
            {article.takeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </aside>
      )}

      <div className="mt-10 space-y-9">
        {article.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-editorial text-2xl font-semibold text-[var(--ink)] sm:text-3xl">{section.heading}</h2>
            <div className="mt-3 space-y-4 text-base leading-relaxed text-[var(--ink-muted)]">
              {section.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {article.comparisonTable && (
        <section className="mt-12 overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            {article.comparisonTable.caption}
          </p>
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--ink)]">
                {article.comparisonTable.headers.map((h) => (
                  <th key={h} className="px-3 py-2.5 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {article.comparisonTable.rows.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-[var(--border)]/60 last:border-0 text-[var(--ink-muted)]">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2.5">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {article.faq.length > 0 && (
        <section className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <h2 className="font-editorial text-2xl font-semibold text-[var(--ink)]">Frequently Asked Questions</h2>
          <dl className="mt-5 space-y-5">
            {article.faq.map((item) => (
              <div key={item.q} className="border-b border-[var(--border)]/70 pb-4 last:border-0 last:pb-0">
                <dt className="text-sm font-semibold text-[var(--ink)]">{item.q}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <aside className="mt-12 rounded-3xl border border-[var(--border)] bg-[var(--surface-muted)] p-7 text-center sm:p-9">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          Ready to Craft Your Suite
        </p>
        <h2 className="font-editorial mt-2 text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
          Publish Your Digital Invitation in Minutes — Zero Subscriptions
        </h2>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={buildLocalizedPath("/templates", locale)}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)] transition-opacity hover:opacity-90"
          >
            Explore 17 Suites
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={buildLocalizedPath("/pricing", locale)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            One-Time Event Passes (€29–€79)
          </Link>
        </div>
      </aside>
    </article>
  );
}
