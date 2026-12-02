import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticleView from "@/components/blog/BlogArticleView";
import SiteFooter from "@/components/footer/SiteFooter";
import SiteHeader from "@/components/navigation/SiteHeader";
import { BRAND_NAME } from "@/lib/constants";
import { findElegantBlogArticle } from "@/lib/seo/elegantBlogFeed";
import {
  DEFAULT_LOCALE,
  INDEXED_SEO_LANGS,
  OG_LOCALE_MAP,
  buildHreflangLanguages,
  isIndexedSeoLang,
  localizedUrl,
} from "@/lib/seoLocales";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

function boundTitle(raw: string): string {
  const suffix = ` | ${BRAND_NAME}`;
  const maxRaw = 65 - suffix.length;
  if (raw.length <= maxRaw) return `${raw}${suffix}`;
  return `${raw.slice(0, Math.max(20, maxRaw - 1)).trimEnd()}…${suffix}`;
}

function boundDescription(raw: string): string {
  const clean = raw.trim();
  if (clean.length <= 158) return clean;
  return `${clean.slice(0, 155).trimEnd()}…`;
}

interface BlogSlugPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const urlLocale = await TranslationService.GetUrlLocale();
  const locale = await TranslationService.GetUserLocale();
  const article = await findElegantBlogArticle(slug, locale);
  if (!article) return { title: `Guide Not Found | ${BRAND_NAME}` };

  const effectiveLocale = urlLocale ?? DEFAULT_LOCALE;
  const indexed = isIndexedSeoLang(effectiveLocale);
  const path = `/blog/${article.slug}`;
  const canonical = indexed ? localizedUrl(path, urlLocale) : localizedUrl(path, DEFAULT_LOCALE);
  const title = boundTitle(article.title);
  const description = boundDescription(
    article.excerpt || `${article.title} — guide by ${BRAND_NAME} for luxury digital invitations.`,
  );

  return {
    title,
    description,
    alternates: indexed
      ? { canonical, languages: buildHreflangLanguages(path, INDEXED_SEO_LANGS) }
      : { canonical },
    robots: indexed ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: BRAND_NAME,
      locale: OG_LOCALE_MAP[effectiveLocale],
      type: "article",
      publishedTime: article.publishedAt,
    },
  };
}

export default async function BlogArticlePage({ params }: BlogSlugPageProps) {
  const { slug } = await params;
  const urlLocale = await TranslationService.GetUrlLocale();
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);
  const article = await findElegantBlogArticle(slug, locale);
  if (!article) notFound();

  return (
    <>
      <SiteHeader locale={locale} currentPath={`/blog/${article.slug}`} nav={t.Nav} />
      <main className="flex-1">
        <BlogArticleView article={article} locale={locale} urlLocale={urlLocale} />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
