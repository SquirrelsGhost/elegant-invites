import { LEGAL_OPERATOR, type LegalDocsBundle, type LegalDocumentCopy } from "@/translations/legal/legalTypes";

export interface LegalLocaleSeed {
  readonly legalTitle: string;
  readonly legalUpdated: string;
  readonly legalLead: string;
  readonly privacyTitle: string;
  readonly privacyUpdated: string;
  readonly privacyLead: string;
  readonly termsTitle: string;
  readonly termsUpdated: string;
  readonly termsLead: string;
  readonly withdrawalTitle: string;
  readonly withdrawalUpdated: string;
  readonly withdrawalLead: string;
  readonly operatorHeading: string;
  readonly contactHeading: string;
  readonly privacyHeading: string;
  readonly rightsHeading: string;
  readonly termsScopeHeading: string;
  readonly termsLicenseHeading: string;
  readonly withdrawalHeading: string;
  readonly bindingNote: string;
}

const OP_LINE = `${LEGAL_OPERATOR.name} · ${LEGAL_OPERATOR.street}, ${LEGAL_OPERATOR.postalCity}, ${LEGAL_OPERATOR.countryEn}`;

export function buildLocalizedLegalBundle(seed: LegalLocaleSeed): LegalDocsBundle {
  const legal: LegalDocumentCopy = {
    title: seed.legalTitle,
    updatedLabel: seed.legalUpdated,
    sections: [
      { id: "operator", heading: seed.operatorHeading, paragraphs: [OP_LINE, `Platform: ${LEGAL_OPERATOR.platformUrl}`] },
      { id: "contact", heading: seed.contactHeading, paragraphs: [], items: [`Email: ${LEGAL_OPERATOR.email}`, `Web: ${LEGAL_OPERATOR.studioUrl}`, "Not entered in commercial register · No VAT ID (Sec. 27a UStG) · Sec. 36 VSBG: No consumer arbitration."] },
      { id: "notice", heading: "Legal & Copyright", paragraphs: [seed.legalLead, seed.bindingNote] },
    ],
  };
  const privacy: LegalDocumentCopy = {
    title: seed.privacyTitle,
    updatedLabel: seed.privacyUpdated,
    sections: [
      { id: "controller", heading: seed.privacyHeading, paragraphs: [OP_LINE, `Contact: ${LEGAL_OPERATOR.email}`, seed.privacyLead] },
      { id: "tech", heading: "Security, Hosting & Payments", paragraphs: ["Hosting on Vercel & PostgreSQL in Germany/EU (IONOS SE, Art. 28 GDPR). Payments via Stripe Payments Europe Ltd. (Ireland). Self-hosted fonts; strictly necessary httpOnly session & locale cookies only (no analytics/ad cookies). Zero-Trust security includes scrypt password hashes, PoW, and hashed device fingerprints (Art. 6(1)(b)/(f) GDPR)."] },
      { id: "rights", heading: seed.rightsHeading, paragraphs: [`GDPR rights (Art. 15–21): email ${LEGAL_OPERATOR.email} to access, correct, delete your account/photos, or opt out of post-event reminders. Supervisory authority: LfDI Baden-Württemberg, Stuttgart.`, seed.bindingNote] },
    ],
  };
  const terms: LegalDocumentCopy = {
    title: seed.termsTitle,
    updatedLabel: seed.termsUpdated,
    sections: [
      { id: "scope", heading: seed.termsScopeHeading, paragraphs: [seed.termsLead, "Passes: Essential (€29), Signature (€49), Royal (€79), optional add-ons (€12–€59), Atelier packages (€59–€390+), and B2B Agency Pack (€390). Final prices in EUR, €0.00 shipping, Stripe Checkout."] },
      { id: "license", heading: seed.termsLicenseHeading, paragraphs: ["Standard hosting term: min. 12 months from purchase or 6 months past event date (5 years with Forever Archive). Instant digital activation under Sec. 356(5) BGB; German law applies.", seed.bindingNote] },
    ],
  };
  const withdrawal: LegalDocumentCopy = {
    title: seed.withdrawalTitle,
    updatedLabel: seed.withdrawalUpdated,
    sections: [
      { id: "withdrawal", heading: seed.withdrawalHeading, paragraphs: [seed.withdrawalLead, `Contact: ${OP_LINE} · ${LEGAL_OPERATOR.email}`, "Premature expiry applies upon instant Studio unlock after express checkout consent (Sec. 356(5) BGB); bespoke custom works follow Sec. 312g(2) No. 1 BGB.", seed.bindingNote] },
    ],
  };
  return { legal, privacy, terms, withdrawal };
}
