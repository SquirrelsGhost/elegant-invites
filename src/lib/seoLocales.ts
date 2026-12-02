import { TEMPLATE_SLUGS } from "@/lib/constants";
import {
  ALL_LOCALES,
  DEFAULT_LOCALE,
  FOREIGN_SEO_LANGS,
  INDEXED_FOREIGN_SEO_LANGS,
  LOCALE_META,
  REGIONAL_HREFLANGS,
  SEO_LANGS,
  UNINDEXED_FOREIGN_SEO_LANGS,
  type ForeignSeoLang,
  type Locale,
  type SeoLang,
} from "@/lib/localeCatalog";

export {
  ALL_LOCALES,
  DEFAULT_LOCALE,
  FOREIGN_SEO_LANGS,
  INDEXED_FOREIGN_SEO_LANGS,
  LOCALE_META,
  REGIONAL_HREFLANGS,
  SEO_LANGS,
  UNINDEXED_FOREIGN_SEO_LANGS,
};
export type { ForeignSeoLang, Locale, SeoLang };

export const LOCALE_COOKIE_NAME = "ei_locale";
export const URL_LOCALE_HEADER = "x-ei-locale";
export const CANONICAL_ORIGIN = "https://elegant-invites.com";

const INDEXED_FOREIGN_SET: ReadonlySet<string> = new Set<string>(INDEXED_FOREIGN_SEO_LANGS);
export const INDEXED_SEO_LANGS: readonly Locale[] = [
  DEFAULT_LOCALE,
  ...INDEXED_FOREIGN_SEO_LANGS.map((code) => code.toUpperCase() as Locale),
];

export const OG_LOCALE_MAP: Record<Locale, string> = Object.fromEntries(
  ALL_LOCALES.map((loc) => [loc, LOCALE_META[loc].ogLocale]),
) as Record<Locale, string>;

const PREFIX_TO_LOCALE: Readonly<Record<string, Locale>> = Object.fromEntries(
  FOREIGN_SEO_LANGS.map((code) => [code, code.toUpperCase() as Locale]),
);

const VALID_LOCALE_SET: ReadonlySet<string> = new Set<string>(ALL_LOCALES);
const TEMPLATE_SET: ReadonlySet<string> = new Set<string>(TEMPLATE_SLUGS);

const LOCALIZABLE_PATHS = new Set<string>([
  "/",
  "/templates",
  "/blog",
  "/pricing",
  "/login",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/account",
  "/studio",
  "/legal",
  "/privacy",
  "/terms",
  "/withdrawal",
]);

export function normalizeLocale(raw: string | undefined | null): Locale | null {
  if (!raw) return null;
  const base = raw.trim().split(/[-_]/)[0]?.toUpperCase() ?? "";
  return VALID_LOCALE_SET.has(base) ? (base as Locale) : null;
}

export function isIndexedSeoLang(localeOrLang: Locale | SeoLang): boolean {
  const lower = localeOrLang.toLowerCase();
  return lower === "en" || INDEXED_FOREIGN_SET.has(lower);
}

export function isPublicTemplatePath(pathname: string): boolean {
  if (!pathname.startsWith("/templates/")) return false;
  const slug = pathname.slice("/templates/".length);
  return TEMPLATE_SET.has(slug);
}

export function isPublicBlogPath(pathname: string): boolean {
  return /^\/blog\/[a-z0-9][a-z0-9-]{1,140}$/.test(pathname);
}

export function isPublicInvitePath(pathname: string): boolean {
  return /^\/i\/[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$/.test(pathname);
}

export function isPublicInvitePhotosPath(pathname: string): boolean {
  return /^\/i\/[a-z0-9][a-z0-9-]{1,62}[a-z0-9]\/photos$/.test(pathname);
}

export function isPublicInviteOgPath(pathname: string): boolean {
  return /^\/i\/[a-z0-9][a-z0-9-]{1,62}[a-z0-9]\/opengraph-image(?:-[a-z0-9]+)?$/.test(pathname);
}

export function isLocalizableStrippedPath(pathname: string): boolean {
  return (
    LOCALIZABLE_PATHS.has(pathname) ||
    isPublicTemplatePath(pathname) ||
    isPublicBlogPath(pathname) ||
    isPublicInvitePath(pathname) ||
    isPublicInvitePhotosPath(pathname)
  );
}

export function parseLocalizedPathname(pathname: string):
  | { kind: "default"; strippedPath: string }
  | { kind: "redirect-en"; strippedPath: string }
  | { kind: "locale"; locale: Locale; prefix: ForeignSeoLang; strippedPath: string } {
  const match = /^\/([a-z]{2})(\/.*)?$/.exec(pathname);
  if (!match?.[1]) return { kind: "default", strippedPath: pathname };
  const prefix = match[1];
  const strippedPath = match[2] && match[2].length > 0 ? match[2] : "/";
  if (prefix === "en") return { kind: "redirect-en", strippedPath };
  const locale = PREFIX_TO_LOCALE[prefix];
  if (locale) return { kind: "locale", locale, prefix: prefix as ForeignSeoLang, strippedPath };
  return { kind: "default", strippedPath: pathname };
}

export function buildLocalizedPath(path: string, locale: Locale | null | undefined): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (!locale || locale === DEFAULT_LOCALE) return clean;
  const prefix = LOCALE_META[locale].lang;
  return clean === "/" ? `/${prefix}` : `/${prefix}${clean}`;
}

export function localizedUrl(pathOrUrl: string, locale?: Locale | null): string {
  const cleanPath = pathOrUrl.replace(/^https?:\/\/[^/]+/, "") || "/";
  return `${CANONICAL_ORIGIN}${buildLocalizedPath(cleanPath, locale)}`;
}

export function buildHreflangLanguages(
  pathOrUrl: string,
  locales: readonly Locale[] = INDEXED_SEO_LANGS,
): Record<string, string> {
  const cleanPath = pathOrUrl.replace(/^https?:\/\/[^/]+/, "") || "/";
  const defaultUrl = localizedUrl(cleanPath, DEFAULT_LOCALE);
  const map: Record<string, string> = { "x-default": defaultUrl };
  for (const loc of locales) {
    const targetUrl = localizedUrl(cleanPath, loc);
    for (const tag of REGIONAL_HREFLANGS[loc]) {
      map[tag] = targetUrl;
    }
  }
  return map;
}
