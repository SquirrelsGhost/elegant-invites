import { cacheLife } from "next/cache";
import type { MetadataRoute } from "next";
import { PUBLIC_SITEMAP_PATHS, TEMPLATE_SLUGS } from "@/lib/constants";
import { getElegantBlogArticles } from "@/lib/seo/elegantBlogFeed";
import { DEFAULT_LOCALE, INDEXED_SEO_LANGS, buildHreflangLanguages, localizedUrl } from "@/lib/seoLocales";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("minutes");
  const now = new Date();
  const templatePaths = TEMPLATE_SLUGS.map((slug) => `/templates/${slug}`);
  const allPaths = [...PUBLIC_SITEMAP_PATHS, ...templatePaths];

  const staticEntries: MetadataRoute.Sitemap = allPaths.flatMap((path) =>
    INDEXED_SEO_LANGS.map((locale) => ({
      url: localizedUrl(path, locale === DEFAULT_LOCALE ? null : locale),
      lastModified: now,
      changeFrequency: path === "/" || path.startsWith("/templates") ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 1 : path.startsWith("/templates") ? 0.9 : path === "/blog" ? 0.85 : 0.7,
      alternates: {
        languages: buildHreflangLanguages(path, INDEXED_SEO_LANGS),
      },
    })),
  );

  const blogArticles = await getElegantBlogArticles("EN").catch(() => []);
  const blogEntries: MetadataRoute.Sitemap = blogArticles.map((article) => ({
    url: localizedUrl(`/blog/${article.slug}`, null),
    lastModified: new Date(article.publishedAt || now),
    changeFrequency: "weekly" as const,
    priority: 0.8,
    alternates: {
      languages: buildHreflangLanguages(`/blog/${article.slug}`, INDEXED_SEO_LANGS),
    },
  }));

  return [...staticEntries, ...blogEntries];
}
