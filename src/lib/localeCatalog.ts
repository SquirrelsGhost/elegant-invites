export type Locale =
  | "EN"
  | "DE"
  | "TR"
  | "AR"
  | "FR"
  | "ES"
  | "IT"
  | "NL"
  | "RU"
  | "PL"
  | "PT"
  | "SQ";

export type SeoLang = Lowercase<Locale>;
export type ForeignSeoLang = Exclude<SeoLang, "en">;

export const SUPPORTED_LOCALES = ["en", "de", "tr", "ar", "fr", "es", "it", "nl", "ru", "pl", "pt", "sq"] as const;
export const DEFAULT_LOCALE: Locale = "EN";

export const ALL_LOCALES: readonly Locale[] = [
  "EN",
  "DE",
  "TR",
  "AR",
  "FR",
  "ES",
  "IT",
  "NL",
  "RU",
  "PL",
  "PT",
  "SQ",
] as const;
export const SEO_LANGS: readonly SeoLang[] = SUPPORTED_LOCALES;
export const FOREIGN_SEO_LANGS: readonly ForeignSeoLang[] = [
  "de",
  "tr",
  "ar",
  "fr",
  "es",
  "it",
  "nl",
  "ru",
  "pl",
  "pt",
  "sq",
] as const;

/**
 * Pycie Stage-1 SEO Focus: concentrate 100% indexation authority on primary English routes first;
 * Foreign locales remain live for visitors with X-Robots-Tag: noindex, follow + rel="nofollow" until Stage 2.
 */
export const INDEXED_FOREIGN_SEO_LANGS: readonly ForeignSeoLang[] = [] as const;
const INDEXED_FOREIGN_SET: ReadonlySet<string> = new Set<string>(INDEXED_FOREIGN_SEO_LANGS);

export const UNINDEXED_FOREIGN_SEO_LANGS: readonly ForeignSeoLang[] = FOREIGN_SEO_LANGS.filter(
  (lang) => !INDEXED_FOREIGN_SET.has(lang),
);

export interface LocaleMetaEntry {
  lang: SeoLang;
  htmlLang: string;
  intlLocale: string;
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
    intlLocale: "en-GB",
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
    intlLocale: "de-DE",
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
    intlLocale: "tr-TR",
    nativeName: "Türkçe",
    englishName: "Turkish",
    regionBadge: "TR · EU",
    dir: "ltr",
    ogLocale: "tr_TR",
    stripeLocale: "tr",
  },
  AR: {
    lang: "ar",
    htmlLang: "ar",
    intlLocale: "ar-AE",
    nativeName: "العربية",
    englishName: "Arabic",
    regionBadge: "UAE · MENA",
    dir: "rtl",
    ogLocale: "ar_AR",
    stripeLocale: "auto",
  },
  FR: {
    lang: "fr",
    htmlLang: "fr-FR",
    intlLocale: "fr-FR",
    nativeName: "Français",
    englishName: "French",
    regionBadge: "FR · CH · BE",
    dir: "ltr",
    ogLocale: "fr_FR",
    stripeLocale: "fr",
  },
  ES: {
    lang: "es",
    htmlLang: "es-ES",
    intlLocale: "es-ES",
    nativeName: "Español",
    englishName: "Spanish",
    regionBadge: "ES · US · LATAM",
    dir: "ltr",
    ogLocale: "es_ES",
    stripeLocale: "es",
  },
  IT: {
    lang: "it",
    htmlLang: "it-IT",
    intlLocale: "it-IT",
    nativeName: "Italiano",
    englishName: "Italian",
    regionBadge: "IT · CH",
    dir: "ltr",
    ogLocale: "it_IT",
    stripeLocale: "it",
  },
  NL: {
    lang: "nl",
    htmlLang: "nl-NL",
    intlLocale: "nl-NL",
    nativeName: "Nederlands",
    englishName: "Dutch",
    regionBadge: "NL · BE",
    dir: "ltr",
    ogLocale: "nl_NL",
    stripeLocale: "nl",
  },
  RU: {
    lang: "ru",
    htmlLang: "ru-RU",
    intlLocale: "ru-RU",
    nativeName: "Русский",
    englishName: "Russian",
    regionBadge: "INTL",
    dir: "ltr",
    ogLocale: "ru_RU",
    stripeLocale: "ru",
  },
  PL: {
    lang: "pl",
    htmlLang: "pl-PL",
    intlLocale: "pl-PL",
    nativeName: "Polski",
    englishName: "Polish",
    regionBadge: "PL · EU",
    dir: "ltr",
    ogLocale: "pl_PL",
    stripeLocale: "pl",
  },
  PT: {
    lang: "pt",
    htmlLang: "pt-BR",
    intlLocale: "pt-BR",
    nativeName: "Português",
    englishName: "Portuguese",
    regionBadge: "BR · PT",
    dir: "ltr",
    ogLocale: "pt_BR",
    stripeLocale: "pt",
  },
  SQ: {
    lang: "sq",
    htmlLang: "sq-AL",
    intlLocale: "sq-AL",
    nativeName: "Shqip",
    englishName: "Albanian",
    regionBadge: "AL · XK · CH",
    dir: "ltr",
    ogLocale: "sq_AL",
    stripeLocale: "auto",
  },
};

export const REGIONAL_HREFLANGS: Record<Locale, readonly string[]> = {
  EN: ["en", "en-US", "en-GB", "en-CA", "en-AU"],
  DE: ["de", "de-DE", "de-AT", "de-CH"],
  TR: ["tr", "tr-TR"],
  AR: ["ar", "ar-AE", "ar-SA", "ar-QA", "ar-KW"],
  FR: ["fr", "fr-FR", "fr-CH", "fr-BE", "fr-CA"],
  ES: ["es", "es-ES", "es-MX", "es-US"],
  IT: ["it", "it-IT", "it-CH"],
  NL: ["nl", "nl-NL", "nl-BE"],
  RU: ["ru", "ru-RU"],
  PL: ["pl", "pl-PL"],
  PT: ["pt", "pt-BR", "pt-PT"],
  SQ: ["sq", "sq-AL", "sq-XK"],
};

export function getIntlLocale(locale: Locale): string {
  return LOCALE_META[locale]?.intlLocale ?? "en-GB";
}
