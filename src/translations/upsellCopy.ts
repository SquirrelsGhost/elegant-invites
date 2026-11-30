import type { Locale } from "@/lib/localeCatalog";
import { EXTRA_UPSELL_LOCALES } from "@/translations/upsellCopyLocales";
import type { AddonId, BespokePackageId } from "@/types/upsell.types";

export interface AddonCopyEntry {
  name: string;
  desc: string;
  badge?: string;
}

export interface BespokePackageCopyEntry {
  name: string;
  tagline: string;
  bullets: readonly string[];
  ctaInstant: string;
  ctaQuote: string;
}

export interface UpsellCopy {
  bumpsTitle: string;
  bumpsSubtitle: string;
  bumpsSelectedLabel: string;
  addons: Record<AddonId, AddonCopyEntry>;
  bespoke: {
    eyebrow: string;
    title: string;
    subtitle: string;
    startingFromPrefix: string;
    packages: Record<Exclude<BespokePackageId, "partner-agency" | "custom-domain">, BespokePackageCopyEntry>;
  };
  partner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    packTitle: string;
    packDesc: string;
    packBullets: readonly string[];
    packCta: string;
    monthlyTitle: string;
    monthlyDesc: string;
    monthlyCta: string;
  };
  requestForm: {
    eyebrow: string;
    title: string;
    subtitle: string;
    packageLabel: string;
    packageLabels: Record<BespokePackageId, string>;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    eventTypeLabel: string;
    eventDateLabel: string;
    guestCountLabel: string;
    budgetLabel: string;
    domainLabel: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
  };
  guestModules: {
    vipEyebrow: string;
    vipSeatsLabel: string;
    vipTableLabel: string;
    vipLimitHint: string;
    multiEventEyebrow: string;
    multiEventTitle: string;
    seatingEyebrow: string;
    seatingTitle: string;
    seatingSubtitle: string;
    seatingPlaceholder: string;
    seatingButton: string;
    seatingNoMatch: string;
    seatingTablePrefix: string;
    giftEyebrow: string;
    giftCopyIban: string;
    giftCopied: string;
    giftPaypal: string;
    giftWishlist: string;
  };
  studioExtras: {
    tabLabel: string;
    unlockHeading: string;
    unlockSubheading: string;
    unlockCtaPrefix: string;
    unlockedBadge: string;
    lockedBadge: string;
    saveHint: string;
  };
}

export const EN_UPSELL_COPY: UpsellCopy = {
  bumpsTitle: "Optional Atelier Add-Ons & Upgrades",
  bumpsSubtitle: "Bundle high-impact guest features directly with your Event Pass — one-time payment, instant activation.",
  bumpsSelectedLabel: "Selected add-ons",
  addons: {
    "multi-event": {
      name: "Multi-Event Bundle",
      desc: "Link Kına, Civil Ceremony & Reception inside one shared luxury invitation with schedule tabs.",
      badge: "Popular",
    },
    "whatsapp-video": {
      name: "WhatsApp 9:16 Video Teaser",
      desc: "Generate & download a 1080×1920 vertical animated video reel ready for WhatsApp & Instagram.",
      badge: "Bestseller",
    },
    "print-suite": {
      name: "Print-Ready Table & QR Suite",
      desc: "Instant print sheets for QR Table Tents, Menu Cards, Welcome Signs & Place Cards matching your palette.",
    },
    "seating-vip": {
      name: "Live Seating Finder & VIP Links",
      desc: "Guests search their table at the venue entrance + personal ?g= links with strict seat limits.",
      badge: "VIP",
    },
    "gift-registry": {
      name: "Gift & Honeymoon Registry",
      desc: "Editorial honeymoon fund card with one-tap IBAN copy, PayPal & registry links.",
    },
    "extra-languages": {
      name: "3+ Extra Languages",
      desc: "Add up to 4 additional guest languages alongside your primary & secondary locale.",
    },
    "custom-domain": {
      name: "Custom Vanity Domain",
      desc: "Your own couple domain (e.g. aylin-emre.com) with SSL setup managed by our team (1 year).",
    },
    "done-for-you": {
      name: "Done-For-You 24h Setup",
      desc: "Send your text, timeline & preferences — our atelier configures and polishes your complete invite.",
      badge: "Concierge",
    },
    "express-6h": {
      name: "6h Express Priority",
      desc: "Same-day concierge turnaround within 6 hours for urgent events and last-minute changes.",
    },
    "forever-archive": {
      name: "5-Year Archive & Memory Book",
      desc: "Keep your photo wall & wishes online for 5 years + 1-click editorial Memory Book PDF export.",
    },
  },
  bespoke: {
    eyebrow: "Bespoke Atelier & Concierge",
    title: "Prefer Tailored Luxury or Done-For-You Service?",
    subtitle: "From 24-hour full setup to custom venue illustrations, private VIP passes & 9:16 motion reels — book online or request a bespoke quote.",
    startingFromPrefix: "from",
    packages: {
      "done-for-you-setup": {
        name: "Done-For-You Setup",
        tagline: "We build & polish your entire invitation in 24 hours.",
        bullets: ["Full Studio configuration from your notes", "Timeline, dress code & Maps verification", "Ready-to-share link & QR sheet"],
        ctaInstant: "Book Done-For-You (€59)",
        ctaQuote: "Inquire",
      },
      "custom-motion-video": {
        name: "Bespoke Motion Save-the-Date",
        tagline: "Hand-edited 9:16 video reel for WhatsApp & Instagram.",
        bullets: ["Custom choreography & music sync", "Delivered in HD 1080×1920 MP4", "1 revision round included"],
        ctaInstant: "Book Motion Reel (€129)",
        ctaQuote: "Inquire",
      },
      "bespoke-design": {
        name: "Bespoke Unikat Suite",
        tagline: "Custom color palette, monogram & venue illustration.",
        bullets: ["Custom couple/family crest & wax seal", "Tailored fine-line venue illustration", "Dedicated background music & typography"],
        ctaInstant: "Request Quote",
        ctaQuote: "Request Bespoke Quote",
      },
      "vip-concierge": {
        name: "VIP Private-Access Concierge",
        tagline: "Multi-tier guest access, custom domain & white-glove care.",
        bullets: ["Private VIP dinner + main reception tiers", "Custom domain + seating & guest import", "Direct WhatsApp concierge until event day"],
        ctaInstant: "Request VIP Concierge",
        ctaQuote: "Request VIP Concierge",
      },
    },
  },
  partner: {
    eyebrow: "For Wedding Planners, Venues & Photographers",
    title: "Host 20–100+ Events a Year? Partner With Atelier Pricing.",
    subtitle: "Unlock Royal White-Label passes at half price for your venue or agency clients — zero Elegant Invites branding, instant delivery.",
    packTitle: "10× Royal White-Label Credit Pack",
    packDesc: "10 unassigned Royal Passes (€39 per event instead of €79). Never expire, assign to any client draft in 1 click.",
    packBullets: [
      "Save €400 vs. single Royal passes (50% partner margin)",
      "Full White-Label footer & Unlimited Guest Photo Wall",
      "Instant Stripe invoice for business accounting",
    ],
    packCta: "Buy 10× Royal Partner Pack (€390)",
    monthlyTitle: "Custom Venue / Agency Retainer",
    monthlyDesc: "Need co-branded agency portals, 50+ events/year, or dedicated concierge SLA for your ballroom or studio?",
    monthlyCta: "Request Partner Agreement",
  },
  requestForm: {
    eyebrow: "Direct Atelier Inquiry",
    title: "Request a Bespoke Invitation or Partner Offer",
    subtitle: "Tell us about your celebration, timeline, or custom wishes. Our team responds personally within 12 hours.",
    packageLabel: "Service / Package",
    packageLabels: {
      "bespoke-design": "Bespoke Unikat Design (from €199)",
      "vip-concierge": "VIP Private-Access Concierge (from €390)",
      "done-for-you-setup": "Done-For-You 24h Setup (€59)",
      "custom-motion-video": "Bespoke Motion Video Reel (€129)",
      "custom-domain": "Custom Domain Setup (€49)",
      "partner-agency": "B2B Venue / Planner Partnership",
    },
    nameLabel: "Your Name",
    emailLabel: "Email Address",
    phoneLabel: "WhatsApp / Phone (optional)",
    eventTypeLabel: "Celebration Type",
    eventDateLabel: "Event Date",
    guestCountLabel: "Estimated Guests",
    budgetLabel: "Target Budget (€)",
    domainLabel: "Desired Domain (optional)",
    detailsLabel: "Special Wishes, Colors, Venue or Questions",
    detailsPlaceholder: "E.g., We want a watercolor sketch of Çırağan Palace, instrumental entrance music, and separate VIP dinner invites...",
    submitLabel: "Send Atelier Request",
    submittingLabel: "Sending request…",
    successTitle: "Atelier Request Received",
    successBody: "Thank you — our concierge team received your brief and will reply via email / WhatsApp within 12 hours.",
    sendAnother: "Submit another request",
  },
  guestModules: {
    vipEyebrow: "Personal Invitation",
    vipSeatsLabel: "Reserved seats",
    vipTableLabel: "Assigned table",
    vipLimitHint: "Your personal link allows up to",
    multiEventEyebrow: "Celebration Program",
    multiEventTitle: "Related Events & Venues",
    seatingEyebrow: "Venue Concierge",
    seatingTitle: "Find Your Table",
    seatingSubtitle: "Enter at least 3 letters of your name to view your assigned table.",
    seatingPlaceholder: "Search your full name…",
    seatingButton: "Find Table",
    seatingNoMatch: "No matching guest found yet — please check spelling or ask at the reception desk.",
    seatingTablePrefix: "Table",
    giftEyebrow: "Wishes & Gift Registry",
    giftCopyIban: "Copy IBAN",
    giftCopied: "IBAN Copied",
    giftPaypal: "Send via PayPal",
    giftWishlist: "Open Gift Registry",
  },
  studioExtras: {
    tabLabel: "Extras & Print",
    unlockHeading: "Expand Your Invitation With Atelier Add-Ons",
    unlockSubheading: "Select locked modules below and unlock them instantly via Stripe — or test all generators live inside Studio.",
    unlockCtaPrefix: "Unlock Selected Add-Ons",
    unlockedBadge: "Unlocked",
    lockedBadge: "Add-On",
    saveHint: "Remember to click Save Draft or Publish Live in Step 3 to persist module changes.",
  },
};

const DE_COPY: UpsellCopy = {
  bumpsTitle: "Optionale Atelier Add-Ons & Upgrades",
  bumpsSubtitle: "Kombiniere starke Gäste-Features direkt mit deinem Event-Pass — Einmalzahlung, sofort aktiv.",
  bumpsSelectedLabel: "Gewählte Add-Ons",
  addons: {
    "multi-event": { name: "Multi-Event-Bundle", desc: "Verknüpfe Kına, Standesamt & Hochzeitsfeier in einer gemeinsamen Luxus-Einladung mit Tabs.", badge: "Beliebt" },
    "whatsapp-video": { name: "WhatsApp 9:16 Video-Teaser", desc: "Animiertes 1080×1920 Hochformat-Video für WhatsApp-Status, Gruppen & Instagram Reels.", badge: "Bestseller" },
    "print-suite": { name: "Druckfertige QR- & Tisch-Suite", desc: "Sofortige Druckbögen für QR-Tischaufsteller, Menükarten, Willkommensschild & Tischkarten." },
    "seating-vip": { name: "Live-Tischfinder & VIP-Links", desc: "Gäste finden ihren Tisch am Saaleingang per Suche + persönliche ?g= Links mit Personenlimit.", badge: "VIP" },
    "gift-registry": { name: "Wunsch- & Geldgeschenk-Modul", desc: "Stilvolle Flitterwochen-Kasse mit 1-Klick-IBAN-Kopie, PayPal & Wunschliste." },
    "extra-languages": { name: "3+ Extra-Sprachen", desc: "Bis zu 4 weitere Gästesprachen zusätzlich zur Haupt- & Zweitsprache freischalten." },
    "custom-domain": { name: "Eigene Wunsch-Domain", desc: "Deine eigene Domain (z. B. aylin-emre.de) inkl. SSL-Einrichtung durch unser Team (1 Jahr)." },
    "done-for-you": { name: "Done-For-You 24h Einrichtung", desc: "Schick uns Eckdaten & Ablauf — wir richten deine komplette Einladung innerhalb von 24h fertig ein.", badge: "Concierge" },
    "express-6h": { name: "6h Express-Priorität", desc: "Garantierte Same-Day-Bearbeitung innerhalb von 6 Stunden für eilige Feiern." },
    "forever-archive": { name: "5-Jahres-Archiv & Erinnerungsbuch", desc: "Foto-Wall & Glückwünsche 5 Jahre online halten + 1-Klick Erinnerungsbuch als Druck-PDF." },
  },
  bespoke: {
    eyebrow: "Bespoke Atelier & Concierge",
    title: "Individuelles Unikat oder Rundum-Service gewünscht?",
    subtitle: "Von der 24h-Kompletteinrichtung über maßgeschneiderte Location-Illustrationen bis zum VIP-Concierge — direkt buchen oder unverbindlich anfragen.",
    startingFromPrefix: "ab",
    packages: {
      "done-for-you-setup": {
        name: "Done-For-You Einrichtung",
        tagline: "Wir bauen & veredeln deine komplette Einladung in 24 Stunden.",
        bullets: ["Komplette Studio-Einrichtung nach deinen Angaben", "Prüfung von Ablauf, Dresscode & Maps-Link", "Versandfertiger Link & QR-Tischaufsteller"],
        ctaInstant: "Done-For-You buchen (€59)",
        ctaQuote: "Anfragen",
      },
      "custom-motion-video": {
        name: "Individuelles Motion-Video (9:16)",
        tagline: "Maßgeschnittene Video-Einladung für WhatsApp & Instagram.",
        bullets: ["Individueller Schnitt mit Musik & Verlobungsfotos", "Auslieferung in Full-HD 1080×1920 MP4", "1 Korrekturschleife inklusive"],
        ctaInstant: "Motion-Video buchen (€129)",
        ctaQuote: "Anfragen",
      },
      "bespoke-design": {
        name: "Bespoke Unikat-Design",
        tagline: "Eigene Farbwelt, Monogramm & Location-Illustration.",
        bullets: ["Eigenes Paar-/Familien-Wappen & Wachssiegel", "Feine Illustration eurer Hochzeitslocation", "Eigene Hintergrundmusik & Typografie"],
        ctaInstant: "Angebot anfordern",
        ctaQuote: "Unikat anfragen",
      },
      "vip-concierge": {
        name: "VIP & Private-Access Concierge",
        tagline: "Abgestufte Gäste-Bereiche, Wunsch-Domain & WhatsApp-Betreuung.",
        bullets: ["Getrennte VIP-Dinner- & Hauptfeier-Ansicht", "Eigene Domain + Sitzplan- & Gästelisten-Import", "Direkter WhatsApp-Concierge bis zur Feier"],
        ctaInstant: "VIP Concierge anfragen",
        ctaQuote: "VIP Concierge anfragen",
      },
    },
  },
  partner: {
    eyebrow: "Für Hochzeitsplaner, Event-Säle & Fotografen",
    title: "20–100+ Feiern pro Jahr? Exklusive B2B-Partnerkonditionen.",
    subtitle: "Sichere dir Royal White-Label-Pässe zum halben Preis für deinen Saal oder deine Agenturkunden — ohne fremdes Branding.",
    packTitle: "10× Royal White-Label Credit-Paket",
    packDesc: "10 freie Royal-Pässe (€39 pro Feier statt €79). Unbegrenzt gültig, per 1-Klick auf jeden Entwurf anwendbar.",
    packBullets: [
      "€400 Ersparnis gegenüber Einzelkauf (50 % Partner-Marge)",
      "Volles White-Labeling & unbegrenzte Gäste-Foto-Wall",
      "Sofortige Stripe-Rechnung für deine Buchhaltung",
    ],
    packCta: "10× Royal Partner-Paket kaufen (€390)",
    monthlyTitle: "Individueller Saal- oder Agentur-Vertrag",
    monthlyDesc: "Du brauchst eigenes Agentur-Branding, 50+ Feiern im Jahr oder einen festen Concierge-SLA?",
    monthlyCta: "Partner-Konditionen anfragen",
  },
  requestForm: {
    eyebrow: "Direkte Atelier-Anfrage",
    title: "Individuelles Design, Sonderwunsch oder Partner-Angebot anfragen",
    subtitle: "Schildere uns kurz deine Wünsche, deinen Termin oder dein geplantes Budget — wir melden uns innerhalb von 12 Stunden.",
    packageLabel: "Gewünschte Leistung",
    packageLabels: {
      "bespoke-design": "Bespoke Unikat-Design (ab €199)",
      "vip-concierge": "VIP Private-Access Concierge (ab €390)",
      "done-for-you-setup": "Done-For-You 24h Einrichtung (€59)",
      "custom-motion-video": "Individuelles Motion-Video (€129)",
      "custom-domain": "Eigene Wunsch-Domain (€49)",
      "partner-agency": "B2B Saal- / Planer-Partnerschaft",
    },
    nameLabel: "Dein Name",
    emailLabel: "E-Mail-Adresse",
    phoneLabel: "WhatsApp / Telefon (optional)",
    eventTypeLabel: "Anlass (z. B. Hochzeit, Kına, Sünnet)",
    eventDateLabel: "Datum der Feier",
    guestCountLabel: "Geschätzte Gästezahl",
    budgetLabel: "Wunsch-Budget (€)",
    domainLabel: "Wunsch-Domain (optional)",
    detailsLabel: "Sonderwünsche, Farben, Location oder Fragen",
    detailsPlaceholder: "Z. B.: Wir wünschen uns eine Aquarell-Skizze unserer Location, unseren Hochzeitssong beim Öffnen und getrennte Einladungen für Standesamt & Abendfeier…",
    submitLabel: "Unverbindliche Anfrage senden",
    submittingLabel: "Wird gesendet…",
    successTitle: "Atelier-Anfrage eingegangen",
    successBody: "Vielen Dank! Unser Concierge-Team hat deine Anfrage erhalten und meldet sich innerhalb von 12 Stunden per E-Mail / WhatsApp.",
    sendAnother: "Weitere Anfrage senden",
  },
  guestModules: {
    vipEyebrow: "Persönliche Einladung",
    vipSeatsLabel: "Reservierte Plätze",
    vipTableLabel: "Euer Tisch",
    vipLimitHint: "Über deinen persönlichen Link sind bis zu",
    multiEventEyebrow: "Festprogramm",
    multiEventTitle: "Weitere Programmpunkte & Orte",
    seatingEyebrow: "Saal-Concierge",
    seatingTitle: "Finde deinen Tisch",
    seatingSubtitle: "Gib mindestens 3 Buchstaben deines Namens ein, um deinen Tisch anzuzeigen.",
    seatingPlaceholder: "Deinen Namen eingeben…",
    seatingButton: "Tisch suchen",
    seatingNoMatch: "Kein passender Eintrag gefunden — bitte Schreibweise prüfen oder am Empfang fragen.",
    seatingTablePrefix: "Tisch",
    giftEyebrow: "Wünsche & Geschenke",
    giftCopyIban: "IBAN kopieren",
    giftCopied: "IBAN kopiert",
    giftPaypal: "Per PayPal schenken",
    giftWishlist: "Wunschliste öffnen",
  },
  studioExtras: {
    tabLabel: "Extras & Druck",
    unlockHeading: "Erweitere deine Einladung mit Atelier Add-Ons",
    unlockSubheading: "Wähle gewünschte Module aus und schalte sie sofort per Stripe frei — alle Generatoren sind im Studio direkt testbar.",
    unlockCtaPrefix: "Ausgewählte Add-Ons freischalten",
    unlockedBadge: "Freigeschaltet",
    lockedBadge: "Add-On",
    saveHint: "Vergiss nicht, in Schritt 3 auf Entwurf speichern oder Live veröffentlichen zu klicken.",
  },
};

const TR_COPY: UpsellCopy = {
  bumpsTitle: "Opsiyonel Atölye Eklentileri",
  bumpsSubtitle: "Davetiyenize tek seferlik ödeme ile güçlü misafir özellikleri ekleyin — anında aktif.",
  bumpsSelectedLabel: "Seçilen eklentiler",
  addons: {
    "multi-event": { name: "Çoklu Etkinlik Paketi", desc: "Kına, Nikah ve Düğün törenlerini tek bir lüks davetiyede sekmelerle birleştirin.", badge: "Popüler" },
    "whatsapp-video": { name: "WhatsApp 9:16 Video Davetiye", desc: "WhatsApp ve Instagram Reels için 1080×1920 dikey animasyonlu video oluşturup indirin.", badge: "Çok Satan" },
    "print-suite": { name: "Baskıya Hazır QR & Masa Seti", desc: "Renk paletinize uyumlu QR Masa Kartı, Menü, Karşılama Panosu ve İsim Kartı çıktıları." },
    "seating-vip": { name: "Canlı Masa Bulucu & VIP Linkler", desc: "Salon girişinde isimle masa sorgulama + kişi limitli özel ?g= davet linkleri.", badge: "VIP" },
    "gift-registry": { name: "Hediye & IBAN Modülü", desc: "Tek tıkla IBAN kopyalama, PayPal ve hediye listesi bağlantıları içeren şık kart." },
    "extra-languages": { name: "3+ Ekstra Dil Desteği", desc: "Ana ve ikinci dile ek olarak 4 adede kadar ekstra misafir dili ekleyin." },
    "custom-domain": { name: "Özel Alan Adı (Domain)", desc: "Size özel alan adı (örn. aylin-emre.com) ekibimiz tarafından SSL ile kurulur (1 yıl)." },
    "done-for-you": { name: "24 Saatte Biz Kuralım", desc: "Bilgilerinizi ve akışı gönderin — tüm davetiyenizi 24 saat içinde eksiksiz hazırlayalım.", badge: "Concierge" },
    "express-6h": { name: "6 Saat Ekspres Öncelik", desc: "Acil organizasyonlar için aynı gün 6 saat içinde öncelikli kurulum." },
    "forever-archive": { name: "5 Yıllık Arşiv & Anı Kitabı", desc: "Fotoğraf duvarını ve tebrikleri 5 yıl saklayın + tek tıkla baskıya hazır Anı Kitabı PDF." },
  },
  bespoke: {
    eyebrow: "Özel Atölye & Concierge",
    title: "Size Özel Tasarım veya Anahtar Teslim Kurulum mu İstiyorsunuz?",
    subtitle: "24 saatte eksiksiz kurulumdan mekan illüstrasyonuna, VIP erişimli özel davetiyeden 9:16 video montaja kadar hemen satın alın veya teklif isteyin.",
    startingFromPrefix: "başlangıç",
    packages: {
      "done-for-you-setup": {
        name: "Anahtar Teslim Kurulum",
        tagline: "Tüm davetiyenizi 24 saatte biz hazırlayıp yayına alıyoruz.",
        bullets: ["Bilgilerinizle tam Studio kurulumu", "Program, kıyafet kodu & konum kontrolü", "Paylaşıma hazır link ve QR masa kartı"],
        ctaInstant: "Kurulum Satın Al (€59)",
        ctaQuote: "Bilgi Al",
      },
      "custom-motion-video": {
        name: "Özel Motion Save-the-Date Video",
        tagline: "WhatsApp ve Instagram için özel kurgulanmış 9:16 video.",
        bullets: ["Fotoğraflarınız ve müziğinizle özel montaj", "Full HD 1080×1920 MP4 teslim", "1 revizyon hakkı dahil"],
        ctaInstant: "Video Sipariş Ver (€129)",
        ctaQuote: "Bilgi Al",
      },
      "bespoke-design": {
        name: "Bespoke Özel Tasarım",
        tagline: "Özgün renk paleti, aile arması & mekan çizimi.",
        bullets: ["Size özel monogram & mühür tasarımı", "Düğün mekanınızın özel illüstrasyonu", "Açılışta özel fon müziği & tipografi"],
        ctaInstant: "Teklif İste",
        ctaQuote: "Özel Teklif İste",
      },
      "vip-concierge": {
        name: "VIP Özel Erişim Concierge",
        tagline: "Kademeli davetli girişi, özel domain & birebir destek.",
        bullets: ["VIP yemek + genel davet için ayrı erişim", "Özel domain + masa planı & liste aktarımı", "Düğün gününe kadar WhatsApp Concierge"],
        ctaInstant: "VIP Teklif İste",
        ctaQuote: "VIP Teklif İste",
      },
    },
  },
  partner: {
    eyebrow: "Düğün Salonları, Organizatörler & Fotoğrafçılar İçin",
    title: "Yılda 20–100+ Etkinlik mi Yönetiyorsunuz? Partner Fiyatlarıyla Çalışın.",
    subtitle: "Müşterileriniz için Royal White-Label paketlerini yarı fiyatına alın — kendi markanızla, anında teslim.",
    packTitle: "10× Royal White-Label Kredi Paketi",
    packDesc: "10 adet boş Royal paket (etkinlik başı €79 yerine €39). Süresiz geçerli, tek tıkla dilediğiniz taslağa tanımlayın.",
    packBullets: [
      "Tekli alıma göre €400 tasarruf (%50 partner kârı)",
      "Tam White-Label alt bilgi & Sınırsız Fotoğraf Duvarı",
      "Muhasebe için anında resmi Stripe faturası",
    ],
    packCta: "10× Royal Partner Paketi Al (€390)",
    monthlyTitle: "Özel Salon / Ajans Anlaşması",
    monthlyDesc: "Salonunuza özel marka paneli, yılda 50+ etkinlik veya öncelikli Concierge desteği mi gerekiyor?",
    monthlyCta: "Partnerlik Teklifi İste",
  },
  requestForm: {
    eyebrow: "Doğrudan Atölye Talebi",
    title: "Özel Tasarım veya Partner Teklifi İsteyin",
    subtitle: "Kutlamanızı, tarihinizi ve özel isteklerinizi paylaşın — ekibimiz 12 saat içinde size dönüş yapsın.",
    packageLabel: "Hizmet / Paket",
    packageLabels: {
      "bespoke-design": "Bespoke Özel Tasarım (€199'dan başlayan)",
      "vip-concierge": "VIP Özel Erişim Concierge (€390'dan başlayan)",
      "done-for-you-setup": "Anahtar Teslim 24s Kurulum (€59)",
      "custom-motion-video": "Özel Motion Video Davetiye (€129)",
      "custom-domain": "Özel Alan Adı Kurulumu (€49)",
      "partner-agency": "B2B Düğün Salonu / Organizatör Partnerliği",
    },
    nameLabel: "Adınız Soyadınız",
    emailLabel: "E-posta Adresiniz",
    phoneLabel: "WhatsApp / Telefon (isteğe bağlı)",
    eventTypeLabel: "Etkinlik Türü",
    eventDateLabel: "Etkinlik Tarihi",
    guestCountLabel: "Tahmini Davetli Sayısı",
    budgetLabel: "Hedef Bütçe (€)",
    domainLabel: "İstenen Alan Adı (isteğe bağlı)",
    detailsLabel: "Özel İstekleriniz, Renkler, Mekan veya Sorularınız",
    detailsPlaceholder: "Örn: Mekanımızın suluboya çizimi, açılışta düğün şarkımız ve nikah/düğün için ayrı VIP erişimi istiyoruz...",
    submitLabel: "Atölye Talebi Gönder",
    submittingLabel: "Gönderiliyor…",
    successTitle: "Talebiniz Alındı",
    successBody: "Teşekkürler — ekibimiz talebinizi aldı ve 12 saat içinde e-posta veya WhatsApp üzerinden dönüş yapacak.",
    sendAnother: "Yeni talep gönder",
  },
  guestModules: {
    vipEyebrow: "Kişiye Özel Davet",
    vipSeatsLabel: "Ayrılan kişi sayısı",
    vipTableLabel: "Masanız",
    vipLimitHint: "Size özel linkiniz en fazla şu kadar kişi içindir:",
    multiEventEyebrow: "Kutlama Programı",
    multiEventTitle: "Bağlantılı Törenler & Mekanlar",
    seatingEyebrow: "Salon Karşılama",
    seatingTitle: "Masanızı Bulun",
    seatingSubtitle: "Masa numaranızı görmek için adınızın en az 3 harfini yazın.",
    seatingPlaceholder: "Adınızı yazın…",
    seatingButton: "Masayı Göster",
    seatingNoMatch: "Eşleşen isim bulunamadı — lütfen yazımı kontrol edin veya karşılama ekibine danışın.",
    seatingTablePrefix: "Masa",
    giftEyebrow: "Tebrik & Hediye",
    giftCopyIban: "IBAN Kopyala",
    giftCopied: "IBAN Kopyalandı",
    giftPaypal: "PayPal ile Gönder",
    giftWishlist: "Hediye Listesini Aç",
  },
  studioExtras: {
    tabLabel: "Eklentiler & Baskı",
    unlockHeading: "Davetiyenizi Atölye Eklentileriyle Güçlendirin",
    unlockSubheading: "İhtiyacınız olan modülleri seçip Stripe ile anında açın — tüm araçları Studio içinde test edebilirsiniz.",
    unlockCtaPrefix: "Seçili Eklentileri Aç",
    unlockedBadge: "Aktif",
    lockedBadge: "Eklenti",
    saveHint: "Değişiklikleri kaydetmek için 3. Adımda Taslağı Kaydet veya Yayına Al butonuna basın.",
  },
};

const AR_COPY: UpsellCopy = {
  bumpsTitle: "إضافات وترقيات الأتيليه الاختيارية",
  bumpsSubtitle: "أضف ميزات حصرية لضيوفك مباشرة مع باقة الدعوة — دفع لمرة واحدة وتفعيل فوري.",
  bumpsSelectedLabel: "الإضافات المختارة",
  addons: {
    "multi-event": { name: "باقة الفعاليات المتعددة", desc: "اربط ليلة الحناء وعقد القران وحفل الزفاف في دعوة واحدة فاخرة.", badge: "شائع" },
    "whatsapp-video": { name: "فيديو تشويقي لواتساب 9:16", desc: "أنشئ وحمّل فيديو عمودي متحرك 1080×1920 جاهز لحالات واتساب وإنستغرام.", badge: "الأكثر مبيعاً" },
    "print-suite": { name: "حزمة الطباعة وبطاقات الطاولة QR", desc: "صفحات جاهزة للطباعة لرموز QR، قائمة الطعام، لوحة الترحيب وبطاقات الأسماء." },
    "seating-vip": { name: "الباحث المباشر عن الطاولة وروابط VIP", desc: "يبحث الضيوف عن طاولتهم عند المدخل + روابط شخصية ?g= بحد أقصى للمرافقين.", badge: "VIP" },
    "gift-registry": { name: "وحدة الهدايا وشهر العسل", desc: "بطاقة أنيقة لهدية شهر العسل مع نسخ IBAN بنقرة واحدة وروابط PayPal." },
    "extra-languages": { name: "3+ لغات إضافية", desc: "أضف ما يصل إلى 4 لغات ضيوف إضافية بجانب اللغة الأساسية والثانوية." },
    "custom-domain": { name: "نطاق خاص (Custom Domain)", desc: "نطاقكم الخاص (مثل aylin-emre.com) مع إعداد SSL من فريقنا لمدة سنة." },
    "done-for-you": { name: "إعداد كامل خلال 24 ساعة", desc: "أرسل لنا التفاصيل والبرنامج وسنقوم بتجهيز دعوتك بالكامل باحترافية.", badge: "كونسيرج" },
    "express-6h": { name: "أولوية سريعة خلال 6 ساعات", desc: "إنجاز وتنفيذ فوري في نفس اليوم خلال 6 ساعات للمناسبات العاجلة." },
    "forever-archive": { name: "أرشيف 5 سنوات وكتاب الذكريات", desc: "احتفظ بحائط الصور والتهاني لمدة 5 سنوات + تصدير كتاب الذكريات بصيغة PDF." },
  },
  bespoke: {
    eyebrow: "الأتيليه الخاص والكونسيرج",
    title: "هل تفضل تصميماً مخصصاً أو خدمة تنفيذ متكاملة؟",
    subtitle: "من الإعداد الكامل خلال 24 ساعة إلى رسم مكان الحفل ودعوات VIP الخاصة — احجز مباشرة أو اطلب عرض سعر.",
    startingFromPrefix: "ابتداءً من",
    packages: {
      "done-for-you-setup": {
        name: "إعداد كامل نيابة عنك",
        tagline: "نصمم ونضبط دعوتك بالكامل خلال 24 ساعة.",
        bullets: ["إعداد كامل في الاستوديو من ملاحظاتك", "مراجعة الجدول وقواعد اللباس والخريطة", "رابط جاهز للمشاركة مع بطاقة QR"],
        ctaInstant: "احجز الإعداد (€59)",
        ctaQuote: "استفسر",
      },
      "custom-motion-video": {
        name: "فيديو موشن مخصص 9:16",
        tagline: "فيديو دعوة احترافي لواتساب وإنستغرام.",
        bullets: ["مونتاج مخصص مع صوركم والموسيقى", "تسليم بجودة HD 1080×1920 MP4", "جولة تعديل واحدة مشمولة"],
        ctaInstant: "اطلب الفيديو (€129)",
        ctaQuote: "استفسر",
      },
      "bespoke-design": {
        name: "تصميم فريد مخصص",
        tagline: "ألوان خاصة، مونوغرام عائلي ورسم لمكان الحفل.",
        bullets: ["ختم شمعي وشعار خاص بالعروسين", "رسم فني لمكان الزفاف", "موسيقى خلفية وخطوط مخصصة"],
        ctaInstant: "اطلب عرض سعر",
        ctaQuote: "اطلب عرض سعر مخصص",
      },
      "vip-concierge": {
        name: "كونسيرج VIP والوصول الخاص",
        tagline: "مستويات دعوة متعددة، نطاق خاص ودعم مباشر.",
        bullets: ["دعوة خاصة لعشاء VIP + الحفل الرئيسي", "نطاق خاص + استيراد قائمة الضيوف والطاولات", "دعم مباشر عبر واتساب حتى يوم الحفل"],
        ctaInstant: "اطلب كونسيرج VIP",
        ctaQuote: "اطلب كونسيرج VIP",
      },
    },
  },
  partner: {
    eyebrow: "لمنظمي الأعراس والقاعات والمصورين",
    title: "هل تنظم 20–100+ فعالية سنوياً؟ أسعار خاصة للشركاء.",
    subtitle: "احصل على باقات Royal White-Label بنصف السعر لعملائك بدون أي علامة تجارية لـ Elegant Invites.",
    packTitle: "حزمة 10 أرصدة Royal White-Label",
    packDesc: "10 دعوات Royal غير مخصصة (€39 للفعالية بدلاً من €79). لا تنتهي صلاحيتها وتُفعل بنقرة واحدة.",
    packBullets: [
      "وفر €400 مقارنة بالشراء الفردي (هامش شريك 50%)",
      "إزالة العلامة بالكامل + حائط صور غير محدود",
      "فاتورة Stripe فورية للمحاسبة",
    ],
    packCta: "شراء حزمة 10× Royal (€390)",
    monthlyTitle: "اتفاقية قاعة أو وكالة مخصصة",
    monthlyDesc: "هل تحتاج بوابة بعلامتك التجارية أو أكثر من 50 فعالية سنوياً؟",
    monthlyCta: "اطلب اتفاقية شراكة",
  },
  requestForm: {
    eyebrow: "طلب مباشر للأتيليه",
    title: "اطلب تصميماً مخصصاً أو عرض شراكة",
    subtitle: "شاركنا تفاصيل مناسبتك وتاريخها ورغباتك الخاصة — يرد فريقنا خلال 12 ساعة.",
    packageLabel: "الخدمة / الباقة",
    packageLabels: {
      "bespoke-design": "تصميم فريد مخصص (ابتداءً من €199)",
      "vip-concierge": "كونسيرج VIP (ابتداءً من €390)",
      "done-for-you-setup": "إعداد كامل خلال 24 ساعة (€59)",
      "custom-motion-video": "فيديو موشن مخصص (€129)",
      "custom-domain": "نطاق خاص (€49)",
      "partner-agency": "شراكة B2B للقاعات والمنظمين",
    },
    nameLabel: "الاسم الكامل",
    emailLabel: "البريد الإلكتروني",
    phoneLabel: "واتساب / الهاتف (اختياري)",
    eventTypeLabel: "نوع المناسبة",
    eventDateLabel: "تاريخ الحفل",
    guestCountLabel: "عدد الضيوف التقديري",
    budgetLabel: "الميزانية المتوقعة (€)",
    domainLabel: "النطاق المطلوب (اختياري)",
    detailsLabel: "تفاصيل إضافية أو ألوان أو مكان الحفل",
    detailsPlaceholder: "مثال: نرغب برسم مائي لمكان الحفل وموسيقى دخول هادئة ودعوة منفصلة لعشاء VIP...",
    submitLabel: "إرسال طلب الأتيليه",
    submittingLabel: "جاري الإرسال…",
    successTitle: "تم استلام طلبك",
    successBody: "شكراً لك — استلم فريق الكونسيرج طلبك وسيتواصل معك خلال 12 ساعة.",
    sendAnother: "إرسال طلب آخر",
  },
  guestModules: {
    vipEyebrow: "دعوة شخصية",
    vipSeatsLabel: "المقاعد المحجوزة",
    vipTableLabel: "طاولتك",
    vipLimitHint: "يسمح رابطك الشخصي بحد أقصى",
    multiEventEyebrow: "برنامج الاحتفال",
    multiEventTitle: "الفعاليات والمواقع المرتبطة",
    seatingEyebrow: "استقبال القاعة",
    seatingTitle: "اعرف رقم طاولتك",
    seatingSubtitle: "أدخل 3 أحرف على الأقل من اسمك لعرض طاولتك.",
    seatingPlaceholder: "اكتب اسمك الكامل…",
    seatingButton: "ابحث عن الطاولة",
    seatingNoMatch: "لم يتم العثور على اسم مطابق — يرجى مراجعة الاستقبال.",
    seatingTablePrefix: "طاولة",
    giftEyebrow: "التهاني والهدايا",
    giftCopyIban: "نسخ IBAN",
    giftCopied: "تم نسخ IBAN",
    giftPaypal: "إرسال عبر PayPal",
    giftWishlist: "فتح قائمة الهدايا",
  },
  studioExtras: {
    tabLabel: "الإضافات والطباعة",
    unlockHeading: "وسّع دعوتك بإضافات الأتيليه",
    unlockSubheading: "اختر الإضافات المقفلة وفعّلها فوراً عبر Stripe — ويمكنك تجربة جميع الأدوات مباشرة.",
    unlockCtaPrefix: "تفعيل الإضافات المختارة",
    unlockedBadge: "مفعل",
    lockedBadge: "إضافة",
    saveHint: "لا تنسَ الضغط على حفظ المسودة أو نشر الدعوة في الخطوة 3 لحفظ التعديلات.",
  },
};

const BASE_COPY: Record<"EN" | "DE" | "TR" | "AR", UpsellCopy> = {
  EN: EN_UPSELL_COPY,
  DE: DE_COPY,
  TR: TR_COPY,
  AR: AR_COPY,
};

export function getUpsellCopy(locale: Locale): UpsellCopy {
  if (locale === "EN" || locale === "DE" || locale === "TR" || locale === "AR") {
    return BASE_COPY[locale];
  }
  const extra = EXTRA_UPSELL_LOCALES[locale];
  if (!extra) return EN_UPSELL_COPY;
  return {
    ...EN_UPSELL_COPY,
    ...extra,
    bespoke: { ...EN_UPSELL_COPY.bespoke, ...extra.bespoke },
    partner: { ...EN_UPSELL_COPY.partner, ...extra.partner },
    requestForm: { ...EN_UPSELL_COPY.requestForm, ...extra.requestForm },
    guestModules: { ...EN_UPSELL_COPY.guestModules, ...extra.guestModules },
    studioExtras: { ...EN_UPSELL_COPY.studioExtras, ...extra.studioExtras },
  };
}
