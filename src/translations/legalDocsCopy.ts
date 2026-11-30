import type { Locale } from "@/lib/localeCatalog";
import type { IMetaCopy } from "@/translations/ITranslation";
import { LEGAL_DOC_DE, WITHDRAWAL_DOC_DE } from "@/translations/legal/legalDeNotice";
import { PRIVACY_DOC_DE } from "@/translations/legal/legalDePrivacy";
import { TERMS_DOC_DE } from "@/translations/legal/legalDeTerms";
import { LEGAL_DOC_EN, WITHDRAWAL_DOC_EN } from "@/translations/legal/legalEnNotice";
import { PRIVACY_DOC_EN } from "@/translations/legal/legalEnPrivacy";
import { TERMS_DOC_EN } from "@/translations/legal/legalEnTerms";
import { getWithdrawalMetaCopy } from "@/translations/legal/legalMetaCopy";
import {
  AR_LEGAL_BUNDLE,
  PL_LEGAL_BUNDLE,
  PT_LEGAL_BUNDLE,
  RU_LEGAL_BUNDLE,
  SQ_LEGAL_BUNDLE,
  TR_LEGAL_BUNDLE,
} from "@/translations/legal/legalOtherEast";
import {
  ES_LEGAL_BUNDLE,
  FR_LEGAL_BUNDLE,
  IT_LEGAL_BUNDLE,
  NL_LEGAL_BUNDLE,
} from "@/translations/legal/legalOtherWest";
import type { LegalDocsBundle, LegalUiCopy } from "@/translations/legal/legalTypes";
import { LEGAL_UI_EAST } from "@/translations/legal/legalUiEast";
import { LEGAL_UI_WEST } from "@/translations/legal/legalUiWest";

export type { LegalDocsBundle, LegalDocumentCopy, LegalSection, LegalUiCopy } from "@/translations/legal/legalTypes";

const LEGAL_BUNDLES: Record<Locale, LegalDocsBundle> = {
  EN: { legal: LEGAL_DOC_EN, privacy: PRIVACY_DOC_EN, terms: TERMS_DOC_EN, withdrawal: WITHDRAWAL_DOC_EN },
  DE: { legal: LEGAL_DOC_DE, privacy: PRIVACY_DOC_DE, terms: TERMS_DOC_DE, withdrawal: WITHDRAWAL_DOC_DE },
  TR: TR_LEGAL_BUNDLE,
  AR: AR_LEGAL_BUNDLE,
  FR: FR_LEGAL_BUNDLE,
  ES: ES_LEGAL_BUNDLE,
  IT: IT_LEGAL_BUNDLE,
  NL: NL_LEGAL_BUNDLE,
  RU: RU_LEGAL_BUNDLE,
  PL: PL_LEGAL_BUNDLE,
  PT: PT_LEGAL_BUNDLE,
  SQ: SQ_LEGAL_BUNDLE,
};

const LEGAL_UI_ALL: Record<Locale, LegalUiCopy> = {
  ...LEGAL_UI_WEST,
  ...LEGAL_UI_EAST,
};

export function getLegalDocsCopy(locale: Locale): LegalDocsBundle {
  return LEGAL_BUNDLES[locale] ?? LEGAL_BUNDLES.EN;
}

export function getLegalUiCopy(locale: Locale): LegalUiCopy {
  return LEGAL_UI_ALL[locale] ?? LEGAL_UI_ALL.EN;
}

export function getWithdrawalMeta(locale: Locale): IMetaCopy {
  return getWithdrawalMetaCopy(locale);
}
