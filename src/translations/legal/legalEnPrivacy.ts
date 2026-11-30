import { LEGAL_OPERATOR, type LegalDocumentCopy } from "@/translations/legal/legalTypes";

export const PRIVACY_DOC_EN: LegalDocumentCopy = {
  title: "Privacy Policy",
  updatedLabel: "Information under Art. 13, 14 GDPR & TDDDG · November 2026",
  sections: [
    {
      id: "controller",
      heading: "1. Data Controller",
      paragraphs: [
        `${LEGAL_OPERATOR.name}, ${LEGAL_OPERATOR.street}, ${LEGAL_OPERATOR.postalCity}, ${LEGAL_OPERATOR.countryEn}. Email: ${LEGAL_OPERATOR.email}, Web: ${LEGAL_OPERATOR.studioUrl}.`,
        `We are not legally required to appoint a data protection officer. For all privacy inquiries, contact ${LEGAL_OPERATOR.email}. Note: The German version (/de/privacy) is legally binding.`,
      ],
    },
    {
      id: "hosting",
      heading: "2. Hosting, Database & Server Logs",
      paragraphs: [
        "Our web platform operates on cloud hosting (Vercel) and a PostgreSQL database hosted on dedicated servers in Germany / EU (IONOS SE), each governed by Data Processing Agreements (Art. 28 GDPR).",
        "With each request, standard technical server logs (IP address, timestamp, requested URL, HTTP status, referrer, browser/User-Agent) are recorded to ensure availability and prevent abuse (Art. 6(1)(f) GDPR) and deleted within 14 days.",
      ],
    },
    {
      id: "device-storage",
      heading: "3. Cookies & Local Storage (Sec. 25 TDDDG)",
      paragraphs: [
        "We do not set advertising, profiling, or marketing cookies and do not load third-party analytics or ad pixels (such as Google Analytics or Meta Pixel).",
        "Only strictly necessary technical data is stored on your device (Sec. 25(2) No. 2 German TDDDG):",
      ],
      items: [
        "Session cookie (httpOnly, SameSite=Lax, Secure): Keeps your Studio and Account login active.",
        "Language cookie (ei_locale): Stores your manually selected interface language.",
        "Local browser storage (localStorage): Stores only your dark/light theme preference (theme).",
      ],
    },
    {
      id: "fonts-media",
      heading: "4. Self-Hosted Fonts & Media",
      paragraphs: [
        "All fonts (bundled locally via next/font), graphics, and SVG ornaments are served from our own infrastructure. Your browser makes zero requests to external Google Fonts servers.",
      ],
    },
    {
      id: "account-security",
      heading: "5. Host Account, Zero-Trust Security & Device Fingerprint",
      paragraphs: [
        "When you create an account, we process your name, email address (including canonical validation against disposable domains), and a scrypt-hashed password to perform our contract (Art. 6(1)(b) GDPR).",
        "To prevent brute-force attacks and session theft, we enforce rate limiting, a lightweight browser Proof-of-Work challenge, rotating session token IDs, a User-Agent hash, and a locally hashed device security fingerprint (HW hash from WebGL, screen, CPU cores, timezone, and language) based on legitimate security interests (Art. 6(1)(f) GDPR).",
      ],
    },
    {
      id: "payments",
      heading: "6. Orders & Stripe Payment Processing",
      paragraphs: [
        "When purchasing passes, add-ons, or bespoke/agency packs, we process order, license, and billing records for contract performance (Art. 6(1)(b) GDPR) and statutory tax retention (Art. 6(1)(c) GDPR).",
        "Payments are processed via Stripe Payments Europe Ltd. (1 Grand Canal Street Lower, Dublin 2, Ireland). Payment credentials are entered directly on Stripe; we receive confirmation, metadata, email, and invoice links.",
      ],
    },
    {
      id: "rsvp-seating",
      heading: "7. Digital Invitations, Guest RSVPs & Seating Lookup",
      paragraphs: [
        "When guests submit an RSVP on a published invitation, we store their name, optional email, party size, optional table/VIP lookup, message, and voluntary dietary or allergy notes.",
        "Where voluntary dietary notes relate to health data, processing is based on explicit guest submission (Art. 9(2)(a) GDPR) solely for host event planning. Private hosts act for personal/household events; commercial event agencies (B2B) operate under a Data Processing Agreement (Art. 28 GDPR).",
      ],
    },
    {
      id: "photo-wall",
      heading: "8. Guest Photo Wall",
      paragraphs: [
        "When guests upload photos to an event photo wall, the guest name, optional caption, and compressed image (JPEG/PNG/WebP) are stored in our database and displayed to viewers of that invitation gallery (Art. 6(1)(b)/(f) GDPR).",
        `Guests confirm before uploading that they hold the required image rights and consent of depicted persons. Hosts can delete photos anytime in Studio, and individuals may request removal anytime at ${LEGAL_OPERATOR.email}.`,
      ],
    },
    {
      id: "atelier-mail",
      heading: "9. Atelier Requests & Email Delivery (with Opt-Out)",
      paragraphs: [
        "When submitting an Atelier quote request, we process your name, email, optional phone/WhatsApp, event details, desired domain, and notes to prepare your quote (Art. 6(1)(b) GDPR).",
        `Transactional emails (verification, password reset, receipts, confirmations) and optional post-event archive reminders are sent via our mail infrastructure (SMTP/MTAKit or Resend as processors). You may object to post-event archive reminders anytime by emailing ${LEGAL_OPERATOR.email}.`,
      ],
    },
    {
      id: "recipients",
      heading: "10. Recipients & International Transfers",
      paragraphs: [
        "We never sell personal data. Data is shared solely with PYCIE Studio and the infrastructure, payment, and mail providers named above. Any US transfers rely on the EU-U.S. Data Privacy Framework (Art. 45 GDPR) or EU Standard Contractual Clauses (Art. 46 GDPR).",
      ],
    },
    {
      id: "retention",
      heading: "11. Retention Periods",
      paragraphs: [],
      items: [
        "Server logs, rate-limit & Proof-of-Work records: maximum 14 days",
        "Host account & invitations: until deleted by you or end of hosting term",
        "Guest RSVPs & photo wall uploads: until deleted by host or expiry of invitation/archive term",
        "Atelier requests without contract: maximum 12 months",
        "Invoices & accounting records: 8 years; commercial correspondence: 6 years (German statutory law)",
      ],
    },
    {
      id: "rights",
      heading: "12. Your Rights Under GDPR",
      paragraphs: ["You have the right to access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction (Art. 18), data portability (Art. 20), withdrawal of consent (Art. 7(3)), and objection (Art. 21 GDPR)."],
      after: [
        `Email ${LEGAL_OPERATOR.email} to exercise any right or request account deletion. You may also lodge a complaint with the supervisory authority: LfDI Baden-Württemberg, Lautenschlagerstraße 20, 70173 Stuttgart, Germany.`,
      ],
    },
  ],
};
