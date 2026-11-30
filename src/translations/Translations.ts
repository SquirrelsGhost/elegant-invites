import type { Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import { AR_TRANSLATION } from "@/translations/ar/ar";
import { DE_TRANSLATION } from "@/translations/de/de";
import { EN_TRANSLATION } from "@/translations/en/en";
import { ES_TRANSLATION } from "@/translations/es/es";
import { FR_TRANSLATION } from "@/translations/fr/fr";
import { IT_TRANSLATION } from "@/translations/it/it";
import { NL_TRANSLATION } from "@/translations/nl/nl";
import { PL_TRANSLATION } from "@/translations/pl/pl";
import { PT_TRANSLATION } from "@/translations/pt/pt";
import { RU_TRANSLATION } from "@/translations/ru/ru";
import { SQ_TRANSLATION } from "@/translations/sq/sq";
import { TR_TRANSLATION } from "@/translations/tr/tr";

export const TRANSLATIONS: Record<Locale, ITranslation> = {
  EN: EN_TRANSLATION,
  DE: DE_TRANSLATION,
  TR: TR_TRANSLATION,
  AR: AR_TRANSLATION,
  FR: FR_TRANSLATION,
  ES: ES_TRANSLATION,
  IT: IT_TRANSLATION,
  NL: NL_TRANSLATION,
  RU: RU_TRANSLATION,
  PL: PL_TRANSLATION,
  PT: PT_TRANSLATION,
  SQ: SQ_TRANSLATION,
};
