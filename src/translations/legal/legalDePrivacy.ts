import { LEGAL_OPERATOR, type LegalDocumentCopy } from "@/translations/legal/legalTypes";

export const PRIVACY_DOC_DE: LegalDocumentCopy = {
  title: "Datenschutzerklärung",
  updatedLabel: "Information nach Art. 13, 14 DSGVO & TDDDG · Stand: November 2026",
  sections: [
    {
      id: "verantwortlicher",
      heading: "1. Verantwortlicher",
      paragraphs: [
        `${LEGAL_OPERATOR.name}, ${LEGAL_OPERATOR.street}, ${LEGAL_OPERATOR.postalCity}, ${LEGAL_OPERATOR.countryDe}. E-Mail: ${LEGAL_OPERATOR.email}, Web: ${LEGAL_OPERATOR.studioUrl}.`,
        `Ein Datenschutzbeauftragter ist gesetzlich nicht zu benennen. Für alle Fragen zum Datenschutz erreichst du uns direkt unter ${LEGAL_OPERATOR.email}.`,
      ],
    },
    {
      id: "hosting",
      heading: "2. Hosting, Datenbank und Server-Logfiles",
      paragraphs: [
        "Die Web-Plattform und das Backend werden über Cloud-Server-Infrastruktur (Vercel) sowie eine PostgreSQL-Datenbank auf einem dedizierten Server in Deutschland / EU (IONOS SE) betrieben, jeweils abgesichert durch Auftragsverarbeitungsverträge nach Art. 28 DSGVO.",
        "Bei jedem Seitenaufruf speichert der Webserver automatisch technische Protokolldaten (IP-Adresse, Datum/Uhrzeit, aufgerufene URL, HTTP-Statuscode, Referrer, Browsertyp und User-Agent), um die Website stabil auszuliefern und Angriffe abzuwehren (Art. 6 Abs. 1 lit. f DSGVO). Server-Logs werden nach spätestens 14 Tagen gelöscht.",
      ],
    },
    {
      id: "endgeraet",
      heading: "3. Cookies und lokaler Browser-Speicher (§ 25 TDDDG)",
      paragraphs: [
        "Diese Website setzt keine Werbe-, Profilierungs- oder Marketing-Cookies und bindet keine externen Analyse-Tools oder Werbepixel (wie Google Analytics oder Meta Pixel) ein.",
        "Ausschließlich technisch notwendige Daten werden auf deinem Endgerät gespeichert (§ 25 Abs. 2 Nr. 2 TDDDG):",
      ],
      items: [
        "Session-Cookie (httpOnly, SameSite=Lax, Secure): Hält deine Anmeldung im Studio und Konto aktiv.",
        "Sprach-Cookie (ei_locale): Speichert deine manuell gewählte Anzeigesprache.",
        "Lokaler Speicher (localStorage): Speichert ausschließlich deine Hell-/Dunkel-Designauswahl (theme).",
      ],
    },
    {
      id: "schriften",
      heading: "4. Schriften und Medien",
      paragraphs: [
        "Alle verwendeten Schriftarten (lokal über next/font eingebunden), Grafiken und SVG-Ornamente werden direkt über unsere eigene Infrastruktur ausgeliefert. Dein Browser baut beim Laden keine Verbindung zu externen Google-Fonts-Servern auf.",
      ],
    },
    {
      id: "konto-sicherheit",
      heading: "5. Gastgeber-Konto, Zero-Trust-Sicherheit & Geräte-Fingerabdruck",
      paragraphs: [
        "Wenn du ein Konto registrierst, verarbeiten wir deinen Namen, deine E-Mail-Adresse (inkl. kanonisierter Adressprüfung gegen Wegwerf-E-Mails) sowie ein mit scrypt gehashtes Passwort zur Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO).",
        "Zum Schutz vor Brute-Force-Angriffen, Credential-Stuffing und Cookie-Diebstahl setzen wir serverseitiges Rate-Limiting, ein lokales Browser-Proof-of-Work, rotierende Session-Token-IDs, einen User-Agent-Hash sowie einen lokal gehashten Geräte-Fingerabdruck (HW-Hash aus WebGL-Renderer, Bildschirmauflösung, CPU-Kernen, Zeitzone und Sprache) auf Grundlage unseres berechtigten Sicherheitsinteresses (Art. 6 Abs. 1 lit. f DSGVO) ein.",
      ],
    },
    {
      id: "zahlungen",
      heading: "6. Bestellungen und Zahlungsabwicklung über Stripe",
      paragraphs: [
        "Beim Kauf von Event-Pässen, Add-ons oder Atelier-/Partnerpaketen verarbeiten wir Bestell-, Lizenz- und Rechnungsdaten zur Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO) und Erfüllung steuerlicher Pflichten (Art. 6 Abs. 1 lit. c DSGVO).",
        "Die Zahlung erfolgt über Stripe Payments Europe Ltd. (1 Grand Canal Street Lower, Dublin 2, Irland). Zahlungsdaten werden direkt bei Stripe eingegeben; wir erhalten Zahlungsstatus, Produkt-Metadaten, E-Mail-Adresse und Rechnungslink.",
      ],
    },
    {
      id: "rsvp-sitzplan",
      heading: "7. Digitale Einladungen, Gäste-RSVPs & Sitzplan",
      paragraphs: [
        "Wenn Gäste über eine veröffentlichte Einladung zusagen oder absagen, verarbeiten wir Name, optionale E-Mail-Adresse, Personenzahl, optionale Tischnummer/VIP-Code, Nachricht sowie freiwillige Hinweise zu Unverträglichkeiten/Allergien.",
        "Soweit freiwillige Angaben zu Allergien oder Ernährung gesundheitsbezogene Informationen berühren, erfolgt die Verarbeitung auf Grundlage der ausdrücklichen freiwilligen Übermittlung durch den Gast (Art. 9 Abs. 2 lit. a DSGVO) ausschließlich zur Veranstaltungsplanung durch den Gastgeber. Für private Feiern handelt der Gastgeber im persönlichen/familiären Bereich; gewerbliche Agenturen/Eventplaner (B2B) nutzen die Plattform im Rahmen einer Auftragsverarbeitung (Art. 28 DSGVO).",
      ],
    },
    {
      id: "fotowall",
      heading: "8. Gäste-Foto-Wall",
      paragraphs: [
        "Laden Gäste auf der Foto-Wall Bilder hoch, werden der eingegebene Gastname, eine optionale Bildunterschrift sowie die komprimierte Bilddatei (JPEG/PNG/WebP) in unserer Datenbank gespeichert und den Betrachtern der jeweiligen Einladungs-Galerie angezeigt (Art. 6 Abs. 1 lit. b bzw. f DSGVO).",
        `Hochladende Gäste bestätigen vor dem Upload, über die erforderlichen Rechte bzw. das Einverständnis abgebildeter Personen zu verfügen. Gastgeber können einzelne Fotos jederzeit im Studio löschen; Betroffene können eine Löschung zudem jederzeit unter ${LEGAL_OPERATOR.email} verlangen.`,
      ],
    },
    {
      id: "atelier-mails",
      heading: "9. Atelier-Anfragen & E-Mail-Versand (inkl. Opt-out)",
      paragraphs: [
        "Bei Anfragen über das Atelier-Formular verarbeiten wir Name, E-Mail, optionale Telefon-/WhatsApp-Nummer, Event-Daten, Wunsch-Domain und Notizen zur Angebotserstellung und Bearbeitung (Art. 6 Abs. 1 lit. b DSGVO).",
        `Transaktions-E-Mails (Verifizierung, Passwort-Reset, Kaufbelege, Atelier-Bestätigung) sowie optionale Post-Event-Erinnerungen zum 5-Jahres-Fotoarchiv versenden wir über unsere angebundene Versand-Infrastruktur (SMTP/MTAKit bzw. Resend als Auftragsverarbeiter). Post-Event-Erinnerungen stützen wir auf § 7 Abs. 3 UWG / Art. 6 Abs. 1 lit. f DSGVO; du kannst dem Erhalt jederzeit formlos per E-Mail an ${LEGAL_OPERATOR.email} widersprechen.`,
      ],
    },
    {
      id: "empfaenger",
      heading: "10. Empfänger und Drittlandübermittlungen",
      paragraphs: [
        "Wir verkaufen keine personenbezogenen Daten. Empfänger sind ausschließlich PYCIE Studio sowie die genannten Infrastruktur-, Zahlungs- und Versanddienstleister. Soweit Anbieter Daten in die USA übermitteln, erfolgt dies auf Basis des EU-U.S. Data Privacy Framework (Art. 45 DSGVO) oder der EU-Standardvertragsklauseln (Art. 46 DSGVO).",
      ],
    },
    {
      id: "speicherdauer",
      heading: "11. Speicherdauer",
      paragraphs: [],
      items: [
        "Server-Logs, Backoff- & Proof-of-Work-Protokolle: höchstens 14 Tage",
        "Gastgeber-Konto & Einladungen: bis zur Löschung durch dich oder Ablauf der gebuchten Hostingdauer",
        "Gäste-RSVPs & Foto-Wall-Uploads: bis zur Löschung durch den Gastgeber oder Ablauf der Einladung/Archivfrist",
        "Atelier-Anfragen ohne Vertragsschluss: höchstens 12 Monate",
        "Rechnungen und Buchungsbelege: 8 Jahre; Geschäftsbriefe: 6 Jahre (§ 147 AO, § 257 HGB)",
      ],
    },
    {
      id: "rechte",
      heading: "12. Deine Rechte nach der DSGVO",
      paragraphs: ["Du hast das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung (Art. 18), Datenübertragbarkeit (Art. 20), Widerruf einer Einwilligung (Art. 7 Abs. 3) sowie Widerspruch (Art. 21 DSGVO)."],
      after: [
        `Zur Ausübung deiner Rechte oder zur Kontolöschung genügt eine E-Mail an ${LEGAL_OPERATOR.email}. Zudem besteht ein Beschwerderecht bei der zuständigen Aufsichtsbehörde: Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg (LfDI BW), Lautenschlagerstraße 20, 70173 Stuttgart.`,
      ],
    },
  ],
};
