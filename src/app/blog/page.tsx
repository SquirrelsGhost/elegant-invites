import type { Metadata } from "next";
import BlogIndexSection from "@/components/blog/BlogIndexSection";
import SiteFooter from "@/components/footer/SiteFooter";
import SiteHeader from "@/components/navigation/SiteHeader";
import { BRAND_NAME } from "@/lib/constants";
import { getElegantBlogArticles } from "@/lib/seo/elegantBlogFeed";
import {
  DEFAULT_LOCALE,
  INDEXED_SEO_LANGS,
  buildHreflangLanguages,
  isIndexedSeoLang,
  localizedUrl,
} from "@/lib/seoLocales";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const urlLocale = await TranslationService.GetUrlLocale();
  const effectiveLocale = urlLocale ?? DEFAULT_LOCALE;
  const indexed = isIndexedSeoLang(effectiveLocale);
  const canonical = indexed ? localizedUrl("/blog", urlLocale) : localizedUrl("/blog", DEFAULT_LOCALE);

  return {
    title: `Digital Invitation & Celebration Journal (2026) | ${BRAND_NAME}`,
    description:
      "Guides on digital wedding invitations with live RSVP, bilingual Kına & Sünnet suites, QR guest photo walls, and subscription-free event passes.",
    alternates: indexed
      ? { canonical, languages: buildHreflangLanguages("/blog", INDEXED_SEO_LANGS) }
      : { canonical },
    robots: indexed ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function BlogIndexPage() {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);
  const articles = await getElegantBlogArticles(locale);

  return (
    <>
      <SiteHeader locale={locale} currentPath="/blog" nav={t.Nav} />
      <main className="flex-1">
        <BlogIndexSection articles={articles} locale={locale} />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
