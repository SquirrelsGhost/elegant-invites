import { LEGAL_OPERATOR, type LegalDocumentCopy } from "@/translations/legal/legalTypes";

export const LEGAL_DOC_DE: LegalDocumentCopy = {
  title: "Impressum & Rechtliche Hinweise",
  updatedLabel: "Angaben gemäß § 5 DDG · Stand: November 2026",
  sections: [
    {
      id: "anbieter",
      heading: "Angaben gemäß § 5 DDG",
      paragraphs: [
        LEGAL_OPERATOR.name,
        `${LEGAL_OPERATOR.street}, ${LEGAL_OPERATOR.postalCity}, ${LEGAL_OPERATOR.countryDe}`,
        `Plattform: ${LEGAL_OPERATOR.platformUrl}`,
      ],
    },
    {
      id: "kontakt",
      heading: "Kontakt",
      paragraphs: [],
      items: [
        `E-Mail: ${LEGAL_OPERATOR.email}`,
        `Website: ${LEGAL_OPERATOR.studioUrl}`,
      ],
    },
    {
      id: "register",
      heading: "Register und Umsatzsteuer",
      paragraphs: [
        "Nicht im Handelsregister eingetragen.",
        "Eine Umsatzsteuer-Identifikationsnummer nach § 27a UStG ist nicht vorhanden.",
      ],
    },
    {
      id: "verantwortlich",
      heading: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
      paragraphs: [`${LEGAL_OPERATOR.name}, ${LEGAL_OPERATOR.street}, ${LEGAL_OPERATOR.postalCity}, ${LEGAL_OPERATOR.countryDe}`],
    },
    {
      id: "streitbeilegung",
      heading: "Verbraucherstreitbeilegung (§ 36 VSBG)",
      paragraphs: [
        "Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
      ],
    },
    {
      id: "haftung",
      heading: "Haftung für Inhalte und Links",
      paragraphs: [
        "Für eigene Inhalte sind wir nach den allgemeinen Gesetzen verantwortlich (§ 7 Abs. 1 DDG). Für übermittelte oder gespeicherte fremde Informationen von Gastgebern und Gästen sind wir nach §§ 8 bis 10 DDG nicht verpflichtet, diese aktiv zu überwachen.",
        "Für die Inhalte verlinkter externer Seiten (z. B. Kartendienste oder externe Geschenkregister) ist stets deren jeweiliger Anbieter verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entfernen wir betroffene Inhalte oder Links umgehend.",
      ],
    },
    {
      id: "urheberrecht",
      heading: "Urheberrecht & TDM-Vorbehalt (§ 44b Abs. 3 UrhG)",
      paragraphs: [
        "Alle digitalen Papeterie-Designs, Illustrationen, Vorlagen, Texte und Software-Komponenten auf elegant-invites.com unterliegen dem deutschen Urheberrecht. Jede unbefugte Vervielfältigung, Weitergabe oder Nutzung zum Text- und Data-Mining (§ 44b Abs. 3 UrhG) sowie für KI-Training ist untersagt.",
      ],
    },
  ],
};

export const WITHDRAWAL_DOC_DE: LegalDocumentCopy = {
  title: "Widerrufsbelehrung & Muster-Widerrufsformular",
  updatedLabel: "Gesetzliche Verbraucherinformationen · § 356 Abs. 4 & 5 BGB",
  sections: [
    {
      id: "widerrufsrecht",
      heading: "Widerrufsrecht für Verbraucher",
      paragraphs: [
        "Verbraucher (§ 13 BGB) haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.",
        `Um dein Widerrufsrecht auszuüben, informiere uns (${LEGAL_OPERATOR.name}, ${LEGAL_OPERATOR.street}, ${LEGAL_OPERATOR.postalCity}, ${LEGAL_OPERATOR.countryDe}, E-Mail: ${LEGAL_OPERATOR.email}) mittels einer eindeutigen Erklärung (z. B. per E-Mail unter Angabe deiner Bestell- oder Session-ID) über deinen Entschluss, diesen Vertrag zu widerrufen.`,
      ],
    },
    {
      id: "erloeschen",
      heading: "Vorzeitiges Erlöschen & Ausnahmen",
      paragraphs: [
        "Digitale Pässe & Add-ons (§ 356 Abs. 5 BGB): Das Widerrufsrecht erlischt bei der Bereitstellung nicht auf einem körperlichen Datenträger befindlicher digitaler Inhalte (sofortige Freischaltung von Event-Pässen und Add-ons im Studio), wenn wir mit der Ausführung begonnen haben, nachdem du im Checkout ausdrücklich zugestimmt hast, dass wir vor Ablauf der Widerrufsfrist beginnen, und du deine Kenntnis vom Verlust des Widerrufsrechts bestätigt hast.",
        "Individuelle Atelier- & Concierge-Leistungen (§ 356 Abs. 4, § 312g Abs. 2 Nr. 1 BGB): Bei Dienstleistungen erlischt das Widerrufsrecht nach vollständiger Erbringung auf ausdrücklichen Wunsch vor Fristablauf; bei individuell nach Kundenspezifikation erstellten Einladungen und Motion-Videos besteht kein Widerrufsrecht.",
        "Unternehmer (§ 14 BGB): Für B2B-Partnerpakete (z. B. 10× Royal White-Label) besteht kein gesetzliches Verbraucherwiderrufsrecht.",
      ],
    },
    {
      id: "musterformular",
      heading: "Muster-Widerrufsformular",
      paragraphs: [
        `An: ${LEGAL_OPERATOR.name}, ${LEGAL_OPERATOR.street}, ${LEGAL_OPERATOR.postalCity}, ${LEGAL_OPERATOR.countryDe} — E-Mail: ${LEGAL_OPERATOR.email}`,
        "„Hiermit widerrufe(n) ich/wir den von mir/uns abgeschlossenen Vertrag über den Kauf folgender digitaler Produkte/Leistungen: [Produktname / Bestell- oder Session-ID], bestellt am [Datum], Name des/der Verbraucher(s), E-Mail-Adresse, Datum.“",
      ],
    },
  ],
};
