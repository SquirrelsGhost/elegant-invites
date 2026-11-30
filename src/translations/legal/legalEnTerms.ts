import { LEGAL_OPERATOR, type LegalDocumentCopy } from "@/translations/legal/legalTypes";

export const TERMS_DOC_EN: LegalDocumentCopy = {
  title: "Terms of Service (AGB)",
  updatedLabel: `Effective: November 2026 · Provider: ${LEGAL_OPERATOR.name}`,
  sections: [
    {
      id: "scope",
      heading: "1. Scope & Contracting Party",
      paragraphs: [
        `These Terms govern all contracts for digital event invitations, Studio unlocks, add-ons, Atelier/Concierge services, and agency packs on ${LEGAL_OPERATOR.platformUrl} between ${LEGAL_OPERATOR.name}, ${LEGAL_OPERATOR.street}, ${LEGAL_OPERATOR.postalCity}, ${LEGAL_OPERATOR.countryEn} (${LEGAL_OPERATOR.email}) and the customer (consumers under Sec. 13 BGB or businesses under Sec. 14 BGB).`,
      ],
    },
    {
      id: "services",
      heading: "2. Services & Packages",
      paragraphs: ["We offer one-time per-event digital passes and optional modules with no automatic subscription:"],
      items: [
        "Event Passes: Essential (€29), Signature (€49), and Royal (€79) as one-time digital licenses per invitation including Studio editor and live RSVP (Photo Wall from Signature upward; White-Label option with Royal).",
        "Digital Add-ons: Multi-Event Tabs (€29), WhatsApp Video Card (€25), Print Suite (€19), VIP Seating Lookup (€29), Gift Registry (€12), Extra Languages (€12), Custom Domain (€49), Done-for-You Setup (€59), Express 6h (€39), and 5-Year Archive & Memory Book PDF (€29).",
        "Atelier & Concierge Packages: Done-for-You (€59), Custom Motion Video (€129), and custom Bespoke/VIP quotes (starting at €199 / €390).",
        "B2B Agency Pack: 10× Royal White-Label credits (€390) exclusively for commercial event planners and agencies (Sec. 14 BGB).",
      ],
    },
    {
      id: "prices-payment",
      heading: "3. Prices, Payment & Instant Activation",
      paragraphs: [
        "All stated prices are final prices in EUR with €0.00 shipping costs. Payments are processed securely via Stripe Payments Europe Ltd.",
        "Event passes and self-serve add-ons activate immediately in Studio upon confirmed payment. Guest checkouts without prior sign-in are automatically linked upon registering or signing in with the same email address.",
      ],
    },
    {
      id: "hosting-term",
      heading: "4. Online Hosting Term & 5-Year Archive",
      paragraphs: [
        "A standard Event Pass includes hosting and storage of the invitation, RSVPs, and photo wall for at least 12 months from purchase or at least 6 months past the saved event date.",
        "Purchasing the 'Forever Archive & Memory Book' add-on extends online hosting and photo wall retention to 5 full years from purchase.",
      ],
    },
    {
      id: "license",
      heading: "5. Usage Rights & White-Label",
      paragraphs: [
        "You receive a non-exclusive, non-transferable license for the respective hosting term to publish the digital invitation for your event. Royal Passes and Agency Packs allow disabling the 'Crafted with Elegant Invites' badge.",
        "Reselling, sublicensing, or copying templates, artwork, or source code outside the platform is prohibited (except permitted client delivery under the B2B Agency Pack).",
      ],
    },
    {
      id: "host-duties",
      heading: "6. Host Responsibilities & Content",
      paragraphs: [
        "Hosts are responsible for the accuracy of dates, venues, gift registry IBANs, and for holding necessary rights to uploaded text, links, and photos.",
        "Unlawful, abusive, or copyright-infringing content is prohibited. Upon substantiated notice, we may suspend or remove affected invitations or guest uploads.",
      ],
    },
    {
      id: "withdrawal",
      heading: "7. Right of Withdrawal & Expiry",
      paragraphs: [
        "Consumers generally have a 14-day right of withdrawal as detailed in our Cancellation Policy (/withdrawal).",
        "For instant digital activation of passes and add-ons, withdrawal expires once performance begins after your express consent and acknowledgement at checkout (Sec. 356(5) BGB). Bespoke items made to customer specification fall under Sec. 312g(2) No. 1 BGB.",
      ],
    },
    {
      id: "liability",
      heading: "8. Warranty & Liability",
      paragraphs: [
        "Statutory warranty rights for digital products apply (Sec. 327 et seq. BGB). Refunded orders via Stripe automatically revoke the associated pass entitlements and unpublish linked invitations.",
        "We are liable without limitation for intent, gross negligence, and injury to life, body, or health. For slight negligence of essential contractual duties, liability is limited to foreseeable typical damages; otherwise liability for slight negligence is excluded.",
      ],
    },
    {
      id: "governing-law",
      heading: "9. Governing Law",
      paragraphs: [
        "German law applies excluding the UN Convention on Contracts for the International Sale of Goods (CISG). Mandatory consumer protection laws of the consumer's country of habitual residence remain unaffected (Art. 6 Rome I).",
      ],
    },
  ],
};
