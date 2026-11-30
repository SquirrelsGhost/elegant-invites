import type { Locale } from "@/lib/localeCatalog";

export interface LegalSection {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly items?: readonly string[];
  readonly after?: readonly string[];
}

export interface LegalDocumentCopy {
  readonly title: string;
  readonly updatedLabel: string;
  readonly sections: readonly LegalSection[];
}

export interface LegalDocsBundle {
  readonly legal: LegalDocumentCopy;
  readonly privacy: LegalDocumentCopy;
  readonly terms: LegalDocumentCopy;
  readonly withdrawal: LegalDocumentCopy;
}

export interface LegalUiCopy {
  readonly withdrawalLinkLabel: string;
  readonly legalNavLabel: string;
  readonly privacyNavLabel: string;
  readonly termsNavLabel: string;
  readonly withdrawalNavLabel: string;
  readonly finalPriceNotice: string;
  readonly checkoutConsentPrefix: string;
  readonly checkoutTermsLabel: string;
  readonly checkoutPrivacyLabel: string;
  readonly checkoutConsentMiddle: string;
  readonly checkoutWithdrawalLabel: string;
  readonly checkoutConsentSuffix: string;
  readonly checkoutConsentError: string;
  readonly registerLegalPrefix: string;
  readonly registerLegalOptOut: string;
  readonly requestPrivacyNotice: string;
  readonly rsvpPrivacyNotice: string;
  readonly photoRightsConfirm: string;
  readonly photoRightsError: string;
  readonly photoPrivacyHint: string;
  readonly guestLegalLabel: string;
  readonly guestPrivacyLabel: string;
}

export const LEGAL_OPERATOR = {
  name: "PYCIE Studio",
  street: "Rötestraße 20",
  postalCity: "74321 Bietigheim-Bissingen",
  countryDe: "Deutschland",
  countryEn: "Germany",
  email: "contact@pycie.com",
  studioUrl: "https://pycie.com",
  platformUrl: "https://elegant-invites.com",
} as const;

export type LegalLocaleMap<T> = Record<Locale, T>;
