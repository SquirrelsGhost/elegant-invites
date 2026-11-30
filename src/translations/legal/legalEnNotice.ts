import { LEGAL_OPERATOR, type LegalDocumentCopy } from "@/translations/legal/legalTypes";

export const LEGAL_DOC_EN: LegalDocumentCopy = {
  title: "Legal Notice & Imprint",
  updatedLabel: "Information pursuant to Sec. 5 German DDG · November 2026",
  sections: [
    {
      id: "operator",
      heading: "Operator Details (Sec. 5 DDG)",
      paragraphs: [
        LEGAL_OPERATOR.name,
        `${LEGAL_OPERATOR.street}, ${LEGAL_OPERATOR.postalCity}, ${LEGAL_OPERATOR.countryEn}`,
        `Platform: ${LEGAL_OPERATOR.platformUrl}`,
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      paragraphs: [],
      items: [
        `Email: ${LEGAL_OPERATOR.email}`,
        `Website: ${LEGAL_OPERATOR.studioUrl}`,
      ],
    },
    {
      id: "register",
      heading: "Register & VAT Notice",
      paragraphs: [
        "Not entered in the commercial register.",
        "No VAT identification number pursuant to Sec. 27a German VAT Act (UStG) is assigned.",
      ],
    },
    {
      id: "editorial",
      heading: "Responsible for Editorial Content (Sec. 18(2) MStV)",
      paragraphs: [`${LEGAL_OPERATOR.name}, ${LEGAL_OPERATOR.street}, ${LEGAL_OPERATOR.postalCity}, ${LEGAL_OPERATOR.countryEn}`],
    },
    {
      id: "dispute",
      heading: "Consumer Dispute Resolution (Sec. 36 VSBG)",
      paragraphs: [
        "We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.",
      ],
    },
    {
      id: "liability",
      heading: "Liability for Content & External Links",
      paragraphs: [
        "We are responsible for our own content under general laws (Sec. 7(1) DDG). Under Sec. 8–10 DDG, we are not obligated to proactively monitor user-submitted invitation or guest content.",
        "External links (such as maps or external gift registries) remain the sole responsibility of their respective operators. Upon notice of legal violations, we remove affected content or links promptly.",
      ],
    },
    {
      id: "copyright",
      heading: "Copyright & TDM Reservation (Sec. 44b(3) UrhG)",
      paragraphs: [
        "All digital stationery suites, illustrations, templates, copy, and software components on elegant-invites.com are protected by German copyright law. Unauthorized reproduction, redistribution, text and data mining (Sec. 44b(3) UrhG), or AI training is strictly prohibited.",
      ],
    },
  ],
};

export const WITHDRAWAL_DOC_EN: LegalDocumentCopy = {
  title: "Right of Withdrawal & Cancellation Policy",
  updatedLabel: "Statutory EU / Sec. 356(4)–(5) German Civil Code (BGB) Notice",
  sections: [
    {
      id: "withdrawal-right",
      heading: "14-Day Right of Withdrawal for Consumers",
      paragraphs: [
        "Consumers (Sec. 13 BGB) generally have the right to withdraw from a distance contract within 14 days without giving any reason. The withdrawal period is 14 days from the day of contract conclusion.",
        `To exercise your right of withdrawal, notify ${LEGAL_OPERATOR.name}, ${LEGAL_OPERATOR.street}, ${LEGAL_OPERATOR.postalCity}, ${LEGAL_OPERATOR.countryEn} (Email: ${LEGAL_OPERATOR.email}) via a clear statement (e.g. email quoting your order or Stripe session ID).`,
      ],
    },
    {
      id: "expiry",
      heading: "Premature Expiry & Statutory Exceptions",
      paragraphs: [
        "Digital Passes & Add-ons (Sec. 356(5) BGB): For digital content not supplied on a tangible medium (instant Studio unlock of Event Passes and add-ons), your right of withdrawal expires once performance begins, provided you expressly consented before checkout that performance starts before the withdrawal period ends and acknowledged losing your right of withdrawal.",
        "Custom Atelier & Concierge Services (Sec. 356(4), Sec. 312g(2) No. 1 BGB): For bespoke setup or concierge services, withdrawal expires upon full performance requested before the 14-day period ends; custom-made motion videos and bespoke designs made to personal specifications are excluded from withdrawal.",
        "Business Customers (Sec. 14 BGB): Statutory consumer withdrawal rights do not apply to B2B Agency Packs (e.g. 10× Royal White-Label).",
      ],
    },
    {
      id: "model-form",
      heading: "Model Withdrawal Form",
      paragraphs: [
        `To: ${LEGAL_OPERATOR.name}, ${LEGAL_OPERATOR.street}, ${LEGAL_OPERATOR.postalCity}, ${LEGAL_OPERATOR.countryEn} — Email: ${LEGAL_OPERATOR.email}`,
        "'I hereby withdraw from the contract concluded by me for the purchase of the following digital product/service: [Product / Order or Session ID], ordered on [Date], Consumer Name & Email, Date.'",
      ],
    },
  ],
};
