import { LEGAL_OPERATOR, type LegalDocumentCopy } from "@/translations/legal/legalTypes";

export const TERMS_DOC_DE: LegalDocumentCopy = {
  title: "Allgemeine Geschäftsbedingungen (AGB)",
  updatedLabel: `Stand: November 2026 · Anbieter: ${LEGAL_OPERATOR.name}`,
  sections: [
    {
      id: "geltungsbereich",
      heading: "1. Geltungsbereich & Vertragspartner",
      paragraphs: [
        `Diese Allgemeinen Geschäftsbedingungen gelten für alle Verträge über digitale Event-Einladungen, Funktionsfreischaltungen, Add-ons, Atelier-/Concierge-Leistungen und Agentur-Pakete auf ${LEGAL_OPERATOR.platformUrl} zwischen ${LEGAL_OPERATOR.name}, ${LEGAL_OPERATOR.street}, ${LEGAL_OPERATOR.postalCity}, ${LEGAL_OPERATOR.countryDe} (${LEGAL_OPERATOR.email}) und dem jeweiligen Kunden (Verbraucher § 13 BGB oder Unternehmer § 14 BGB).`,
      ],
    },
    {
      id: "leistungen",
      heading: "2. Leistungsgegenstand & Pakete",
      paragraphs: ["Angeboten werden einmalige digitale Event-Pässe und Zusatzleistungen pro Veranstaltung ohne automatisches Abo:"],
      items: [
        "Event-Pässe: Essential (29 €), Signature (49 €) und Royal (79 €) als einmalige digitale Lizenz pro Einladung inkl. Studio-Editor und Live-RSVP (Foto-Wall ab Signature; White-Label-Option bei Royal).",
        "Digitale Add-ons: u. a. Multi-Event-Tabs (29 €), WhatsApp-Video-Karte (25 €), Druck-Suite (19 €), VIP-Sitzplan-Lookup (29 €), Geschenk- & IBAN-Liste (12 €), Extra-Sprachen (12 €), Custom Domain (49 €), Done-for-You Setup (59 €), Express 6h (39 €) sowie 5-Jahres-Archiv & Memory Book PDF (29 €).",
        "Atelier- & Concierge-Pakete: Done-for-You (59 €), Custom Motion Video (129 €) sowie individuelle Bespoke-/VIP-Angebote (ab 199 € bzw. 390 €).",
        "B2B Partner-Paket: 10× Royal White-Label-Credits (390 €) ausschließlich für gewerbliche Event-Planer und Agenturen (§ 14 BGB).",
      ],
    },
    {
      id: "preise-zahlung",
      heading: "3. Preise, Zahlung & Sofort-Freischaltung",
      paragraphs: [
        "Alle angegebenen Preise sind Endpreise in Euro (EUR) bei 0,00 € Versandkosten. Die Zahlungsabwicklung erfolgt sicher über Stripe Payments Europe Ltd.",
        "Event-Pässe und Selbstbedienungs-Add-ons werden unmittelbar nach Zahlungsbestätigung im Studio freigeschaltet. Bei Gast-Checkouts ohne vorherige Anmeldung wird der Pass nach Registrierung/Anmeldung mit derselben E-Mail-Adresse automatisch dem Konto zugeordnet.",
      ],
    },
    {
      id: "laufzeit",
      heading: "4. Online-Laufzeit & 5-Jahres-Archiv",
      paragraphs: [
        "Ein regulärer Event-Pass berechtigt zur Veröffentlichung und Speicherung der Einladung inkl. RSVPs und Foto-Wall für mindestens 12 Monate ab Kauf bzw. mindestens 6 Monate über das eingetragene Veranstaltungsdatum hinaus.",
        "Mit Buchung des Add-ons „Forever Archive & Memory Book“ verlängert sich die Online-Speicherung der Einladung und Gäste-Foto-Wall auf 5 Jahre ab Kaufdatum.",
      ],
    },
    {
      id: "nutzungsrechte",
      heading: "5. Nutzungsrechte & White-Label",
      paragraphs: [
        "Der Kunde erhält ein einfaches, zeitlich auf die jeweilige Laufzeit beschränktes, nicht übertragbares Nutzungsrecht zur Veröffentlichung der Einladung für das jeweilige Event. Bei Royal-Pässen und dem Agentur-Paket darf das „Crafted with Elegant Invites“-Signet im White-Label-Modus deaktiviert werden.",
        "Der Weiterverkauf, die Unterlizenzierung oder das Kopieren von Vorlagen, Grafiken, Texten oder Quellcode außerhalb der Plattform ist untersagt (ausgenommen die zulässige Event-Auslieferung für eigene Endkunden im Rahmen des B2B-Partnerpakets).",
      ],
    },
    {
      id: "pflichten",
      heading: "6. Pflichten der Gastgeber & Inhalte",
      paragraphs: [
        "Gastgeber sind für die Richtigkeit von Terminen, Ortsangaben, Zahlungs-/Geschenk-IBANs sowie für die Einholung erforderlicher Rechte an hochgeladenen Texten, Links und Fotos verantwortlich.",
        "Rechtswidrige, beleidigende oder urheberrechtsverletzende Inhalte sind untersagt. Bei begründeten Meldungen dürfen betroffene Einladungen oder einzelne Gäste-Uploads vorübergehend gesperrt oder entfernt werden.",
      ],
    },
    {
      id: "widerruf",
      heading: "7. Widerrufsrecht & Vorzeitiges Erlöschen",
      paragraphs: [
        "Verbrauchern steht grundsätzlich ein 14-tägiges Widerrufsrecht gemäß unserer Widerrufsbelehrung (/withdrawal) zu.",
        "Bei sofortiger digitaler Freischaltung von Event-Pässen und Add-ons erlischt das Widerrufsrecht mit Ausführungsbeginn nach ausdrücklicher Zustimmung und Bestätigung im Checkout (§ 356 Abs. 5 BGB). Für individuelle Maßanfertigungen gilt § 312g Abs. 2 Nr. 1 BGB.",
      ],
    },
    {
      id: "haftung",
      heading: "8. Gewährleistung & Haftung",
      paragraphs: [
        "Für digitale Produkte gelten die gesetzlichen Mängelhaftungsrechte (§§ 327 ff. BGB). Bei Rückerstattungen über Stripe werden die zugehörigen Pass-Freischaltungen widerrufen und betroffene Einladungen deaktiviert.",
        "Wir haften unbeschränkt bei Vorsatz, grober Fahrlässigkeit sowie bei Verletzung von Leben, Körper oder Gesundheit. Bei leicht fahrlässiger Verletzung wesentlicher Vertragspflichten ist die Haftung auf den vertragstypischen, vorhersehbaren Schaden begrenzt; im Übrigen ist eine Haftung für leichte Fahrlässigkeit ausgeschlossen.",
      ],
    },
    {
      id: "schluss",
      heading: "9. Schlussbestimmungen",
      paragraphs: [
        "Es gilt deutsches Recht unter Ausschluss des UN-Kaufrechts (CISG). Gegenüber Verbrauchern bleiben zwingende Schutzvorschriften des Staates, in dem sie ihren gewöhnlichen Aufenthalt haben, unberührt (Art. 6 Rom-I-VO).",
      ],
    },
  ],
};
