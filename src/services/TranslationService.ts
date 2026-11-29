import { cache } from "react";
import { cookies, headers } from "next/headers";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE_NAME,
  URL_LOCALE_HEADER,
  normalizeLocale,
  type Locale,
} from "@/lib/seoLocales";
import type { ITranslation } from "@/translations/ITranslation";
import { TRANSLATIONS } from "@/translations/Translations";

const getUrlLocaleCached = cache(async (): Promise<Locale | null> => {
  const hdrs = await headers();
  return normalizeLocale(hdrs.get(URL_LOCALE_HEADER));
});

const getUserLocaleCached = cache(async (): Promise<Locale> => {
  const urlLocale = await getUrlLocaleCached();
  if (urlLocale) return urlLocale;

  const jar = await cookies();
  const cookieLocale = normalizeLocale(jar.get(LOCALE_COOKIE_NAME)?.value);
  if (cookieLocale) return cookieLocale;

  return DEFAULT_LOCALE;
});

export class TranslationService {
  static GetTranslations(locale: Locale): ITranslation {
    return TRANSLATIONS[locale] ?? TRANSLATIONS[DEFAULT_LOCALE];
  }

  static GetUrlLocale(): Promise<Locale | null> {
    return getUrlLocaleCached();
  }

  static async GetSeoTranslations(): Promise<{
    t: ITranslation;
    urlLocale: Locale | null;
    seoLocale: Locale;
  }> {
    const urlLocale = await getUrlLocaleCached();
    const seoLocale = urlLocale ?? DEFAULT_LOCALE;
    return {
      t: TranslationService.GetTranslations(seoLocale),
      urlLocale,
      seoLocale,
    };
  }

  static GetUserLocale(): Promise<Locale> {
    return getUserLocaleCached();
  }

  static async GetUserTranslations(): Promise<ITranslation> {
    const locale = await getUserLocaleCached();
    return TranslationService.GetTranslations(locale);
  }
}
