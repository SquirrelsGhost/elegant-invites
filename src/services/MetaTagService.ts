import type { Metadata } from "next";
import { BRAND_NAME } from "@/lib/constants";
import {
  ALL_LOCALES,
  DEFAULT_LOCALE,
  INDEXED_SEO_LANGS,
  OG_LOCALE_MAP,
  buildHreflangLanguages,
  isIndexedSeoLang,
  localizedUrl,
  type Locale,
} from "@/lib/seoLocales";
import type { IMetaCopy } from "@/translations/ITranslation";

export class MetaTagService {
  static CreateMetaTags(props: IMetaCopy, urlLocale?: Locale | null): Metadata {
    const effectiveLocale: Locale = urlLocale && ALL_LOCALES.includes(urlLocale) ? urlLocale : DEFAULT_LOCALE;
    const canonicalLocale = urlLocale && ALL_LOCALES.includes(urlLocale) ? urlLocale : null;
    const effectiveUrl = localizedUrl(props.url, canonicalLocale);
    const indexed = isIndexedSeoLang(effectiveLocale);
    const ogLocale = OG_LOCALE_MAP[effectiveLocale];
    const alternateLocale = INDEXED_SEO_LANGS.filter((l) => l !== effectiveLocale).map((l) => OG_LOCALE_MAP[l]);

    return {
      title: props.title,
      description: props.description,
      keywords: props.tags,
      applicationName: BRAND_NAME,
      alternates: indexed
        ? {
            canonical: effectiveUrl,
            languages: buildHreflangLanguages(props.url, INDEXED_SEO_LANGS),
          }
        : {
            canonical: localizedUrl(props.url, DEFAULT_LOCALE),
          },
      robots: indexed
        ? {
            index: true,
            follow: true,
            googleBot: {
              index: true,
              follow: true,
              "max-image-preview": "large",
              "max-snippet": -1,
              "max-video-preview": -1,
            },
          }
        : {
            index: false,
            follow: true,
          },
      openGraph: {
        title: props.title,
        description: props.description,
        url: effectiveUrl,
        siteName: BRAND_NAME,
        locale: ogLocale,
        alternateLocale,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: props.title,
        description: props.description,
      },
    };
  }
}
