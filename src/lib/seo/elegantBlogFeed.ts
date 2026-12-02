import type { Locale } from "@/lib/seoLocales";

export interface ElegantBlogSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

export interface ElegantBlogComparisonTable {
  readonly caption: string;
  readonly headers: readonly string[];
  readonly rows: readonly (readonly string[])[];
}

export interface ElegantBlogFaqItem {
  readonly q: string;
  readonly a: string;
}

export interface ElegantBlogArticle {
  readonly clusterKey: string;
  readonly category: string;
  readonly dayKey: string;
  readonly publishedAt: string;
  readonly lang: "en" | "de" | "tr" | "ar" | "ru";
  readonly title: string;
  readonly slug: string;
  readonly excerpt: string;
  readonly readingTimeMin: number;
  readonly focusKeyword?: string;
  readonly takeaways: readonly string[];
  readonly sections: readonly ElegantBlogSection[];
  readonly comparisonTable?: ElegantBlogComparisonTable;
  readonly faq: readonly ElegantBlogFaqItem[];
}

type FeedLang = "en" | "de" | "tr" | "ar" | "ru";

interface RawClusterLanguage {
  title?: string;
  slug?: string;
  excerpt?: string;
  readingTimeMin?: number;
  hasFullBody?: boolean;
  focusKeyword?: string;
  takeaways?: string[];
  sections?: Array<{ heading?: string; paragraphs?: string[] }>;
  comparisonTable?: { caption?: string; headers?: string[]; rows?: string[][] };
  faq?: Array<{ q?: string; a?: string }>;
}

interface RawCluster {
  clusterKey?: string;
  category?: string;
  dayKey?: string;
  publishedAt?: string;
  languages?: Partial<Record<FeedLang, RawClusterLanguage>>;
}

interface FeedResponse {
  success?: boolean;
  data?: { clusters?: RawCluster[] };
}

const FEED_URLS = [
  "https://pycie.de/api/seo-blog/feed?siteId=elegantinvites",
  "https://www.pycie.com/api/seo-blog/feed?siteId=elegantinvites",
] as const;

const SPAM_SLUG_RE = /(?:^|[-/\s])seo[- ]?focus[- ]?20\d{2}/i;
const CACHE_TTL_MS = 5 * 60 * 1000;
const EMPTY_RETRY_TTL_MS = 15 * 1000;

let cachedClusters: RawCluster[] | null = null;
let cachedAt = -Infinity;
let cachedTtlMs = CACHE_TTL_MS;

function resolveFeedLang(locale?: Locale): FeedLang {
  switch (locale) {
    case "DE":
      return "de";
    case "TR":
      return "tr";
    case "AR":
      return "ar";
    case "RU":
      return "ru";
    default:
      return "en";
  }
}

function isUsableEntry(entry: RawClusterLanguage | undefined): entry is RawClusterLanguage {
  if (!entry?.slug || !entry?.title || !entry.hasFullBody) return false;
  return (entry.sections ?? []).some((s) => s.heading && Array.isArray(s.paragraphs) && s.paragraphs.length > 0);
}

function mapClusterToArticle(c: RawCluster, preferredLang: FeedLang): ElegantBlogArticle | null {
  if (!c.clusterKey || !c.languages) return null;
  const preferred = c.languages[preferredLang];
  const fallbackEn = c.languages.en;
  const chosenLang: FeedLang = isUsableEntry(preferred) ? preferredLang : "en";
  const entry = chosenLang === preferredLang ? preferred : fallbackEn;
  if (!isUsableEntry(entry) || !entry.slug || !entry.title) return null;

  if (SPAM_SLUG_RE.test(c.clusterKey) || SPAM_SLUG_RE.test(entry.slug) || SPAM_SLUG_RE.test(entry.title)) {
    return null;
  }

  const sections = (entry.sections ?? [])
    .filter((s) => s.heading && Array.isArray(s.paragraphs) && s.paragraphs.length > 0)
    .map((s) => ({
      heading: String(s.heading),
      paragraphs: (s.paragraphs ?? []).map(String),
    }));
  if (sections.length === 0) return null;

  return {
    clusterKey: c.clusterKey,
    category: c.category || "events",
    dayKey: c.dayKey || "2026-12-02",
    publishedAt: c.publishedAt || `${c.dayKey || "2026-12-02"}T08:00:00.000Z`,
    lang: chosenLang,
    title: entry.title,
    slug: entry.slug,
    excerpt: entry.excerpt || "",
    readingTimeMin: entry.readingTimeMin || 5,
    focusKeyword: entry.focusKeyword,
    takeaways: Array.isArray(entry.takeaways) ? entry.takeaways : [],
    sections,
    comparisonTable:
      entry.comparisonTable?.headers?.length && entry.comparisonTable?.rows?.length
        ? {
            caption: entry.comparisonTable.caption || "Comparison",
            headers: entry.comparisonTable.headers,
            rows: entry.comparisonTable.rows,
          }
        : undefined,
    faq: (entry.faq ?? [])
      .filter((item) => item.q && item.a)
      .map((item) => ({ q: String(item.q), a: String(item.a) })),
  };
}

async function fetchRawClusters(): Promise<RawCluster[]> {
  if (cachedClusters && Date.now() - cachedAt < cachedTtlMs) {
    return cachedClusters;
  }

  for (const url of FEED_URLS) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        signal: AbortSignal.timeout(4500),
      });
      if (!res.ok) continue;
      const json = (await res.json()) as FeedResponse;
      const clusters = json.data?.clusters;
      if (!json.success || !Array.isArray(clusters)) continue;
      cachedClusters = clusters;
      cachedAt = Date.now();
      cachedTtlMs = clusters.length > 0 ? CACHE_TTL_MS : EMPTY_RETRY_TTL_MS;
      return clusters;
    } catch {
      // try fallback feed URL
    }
  }

  return cachedClusters ?? [];
}

export async function getElegantBlogArticles(locale: Locale = "EN"): Promise<ElegantBlogArticle[]> {
  const clusters = await fetchRawClusters();
  const preferredLang = resolveFeedLang(locale);
  return clusters
    .map((c) => mapClusterToArticle(c, preferredLang))
    .filter((a): a is ElegantBlogArticle => Boolean(a))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function findElegantBlogArticle(
  slug: string,
  locale: Locale = "EN",
): Promise<ElegantBlogArticle | undefined> {
  const clusters = await fetchRawClusters();
  const preferredLang = resolveFeedLang(locale);
  for (const c of clusters) {
    const mapped = mapClusterToArticle(c, preferredLang);
    if (mapped?.slug === slug) return mapped;
    const allLangs = Object.values(c.languages ?? {});
    if (allLangs.some((l) => l?.slug === slug) && mapped) {
      return mapped;
    }
  }
  return undefined;
}
