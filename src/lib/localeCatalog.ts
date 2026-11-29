export type Locale = "EN" | "DE" | "TR";

export type SeoLang = Lowercase<Locale>;
export type ForeignSeoLang = Exclude<SeoLang, "en">;

export const SUPPORTED_LOCALES = ["en", "de", "tr"] as const;
export const DEFAULT_LOCALE: Locale = "EN";

export const ALL_LOCALES: readonly Locale[] = ["EN", "DE", "TR"] as const;
export const SEO_LANGS: readonly SeoLang[] = ["en", "de", "tr"] as const;
export const FOREIGN_SEO_LANGS: readonly ForeignSeoLang[] = ["de", "tr"] as const;

/**
 * Pycie Stage-1 SEO Focus: concentrate 100% indexation authority on primary English routes first;
 * DE & TR remain live for visitors with X-Robots-Tag: noindex, follow + rel="nofollow" until Stage 2.
 */
export const INDEXED_FOREIGN_SEO_LANGS: readonly ForeignSeoLang[] = [] as const;
const INDEXED_FOREIGN_SET: ReadonlySet<string> = new Set<string>(INDEXED_FOREIGN_SEO_LANGS);

export const UNINDEXED_FOREIGN_SEO_LANGS: readonly ForeignSeoLang[] = FOREIGN_SEO_LANGS.filter(
  (lang) => !INDEXED_FOREIGN_SET.has(lang),
);

export interface LocaleMetaEntry {
  lang: SeoLang;
  htmlLang: string;
  nativeName: string;
  englishName: string;
  regionBadge: string;
  dir: "ltr" | "rtl";
  ogLocale: string;
  stripeLocale: string;
}

export const LOCALE_META: Record<Locale, LocaleMetaEntry> = {
  EN: {
    lang: "en",
    htmlLang: "en-US",
    nativeName: "English",
    englishName: "English",
    regionBadge: "GLOBAL",
    dir: "ltr",
    ogLocale: "en_US",
    stripeLocale: "en",
  },
  DE: {
    lang: "de",
    htmlLang: "de-DE",
    nativeName: "Deutsch",
    englishName: "German",
    regionBadge: "DE · AT · CH",
    dir: "ltr",
    ogLocale: "de_DE",
    stripeLocale: "de",
  },
  TR: {
    lang: "tr",
    htmlLang: "tr-TR",
    nativeName: "Türkçe",
    englishName: "Turkish",
    regionBadge: "TR · EU",
    dir: "ltr",
    ogLocale: "tr_TR",
    stripeLocale: "tr",
  },
};

export const REGIONAL_HREFLANGS: Record<Locale, readonly string[]> = {
  EN: ["en", "en-US", "en-GB", "en-CA", "en-AU"],
  DE: ["de", "de-DE", "de-AT", "de-CH"],
  TR: ["tr", "tr-TR"],
};
