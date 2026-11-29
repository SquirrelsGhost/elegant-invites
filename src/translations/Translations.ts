import type { Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import { DE_TRANSLATION } from "@/translations/de/de";
import { EN_TRANSLATION } from "@/translations/en/en";
import { TR_TRANSLATION } from "@/translations/tr/tr";

export const TRANSLATIONS: Record<Locale, ITranslation> = {
  EN: EN_TRANSLATION,
  DE: DE_TRANSLATION,
  TR: TR_TRANSLATION,
};
