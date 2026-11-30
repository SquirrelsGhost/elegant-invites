import type { Locale } from "@/lib/localeCatalog";
import type { UpsellCopy } from "@/translations/upsellCopy";

export type PartialUpsellOverride = {
  bumpsTitle?: string;
  bumpsSubtitle?: string;
  bumpsSelectedLabel?: string;
  bespoke?: Partial<UpsellCopy["bespoke"]>;
  partner?: Partial<UpsellCopy["partner"]>;
  requestForm?: Partial<UpsellCopy["requestForm"]>;
  guestModules?: Partial<UpsellCopy["guestModules"]>;
  studioExtras?: Partial<UpsellCopy["studioExtras"]>;
};

export const EXTRA_UPSELL_LOCALES: Partial<Record<Locale, PartialUpsellOverride>> = {
  FR: {
    bumpsTitle: "Options & Suppléments Atelier",
    bumpsSubtitle: "Ajoutez des modules exclusifs directement avec votre Pass — paiement unique, activation immédiate.",
    bumpsSelectedLabel: "Options sélectionnées",
    bespoke: {
      eyebrow: "Atelier Sur-Mesure & Conciergerie",
      title: "Vous préférez du sur-mesure ou un service clé en main ?",
      subtitle: "Configuration en 24h, illustration du lieu ou conciergerie VIP — réservez en ligne ou demandez un devis.",
    },
    partner: {
      eyebrow: "Pour Wedding Planners, Salles & Photographes",
      title: "Plus de 20 événements par an ? Tarifs Partenaires.",
      packCta: "Acheter le Pack 10× Royal (€390)",
      monthlyCta: "Demander un accord partenaire",
    },
    requestForm: {
      eyebrow: "Demande Atelier Directe",
      title: "Demander une création sur-mesure",
      submitLabel: "Envoyer la demande",
      successTitle: "Demande reçue",
    },
    guestModules: {
      vipEyebrow: "Invitation Personnelle",
      vipSeatsLabel: "Places réservées",
      vipTableLabel: "Votre table",
      multiEventTitle: "Événements & Lieux associés",
      seatingTitle: "Trouver votre table",
      seatingButton: "Rechercher",
      seatingTablePrefix: "Table",
      giftEyebrow: "Vœux & Cadeaux",
      giftCopyIban: "Copier l'IBAN",
      giftCopied: "IBAN copié",
    },
    studioExtras: {
      tabLabel: "Extras & Print",
      unlockedBadge: "Activé",
    },
  },
  ES: {
    bumpsTitle: "Extras y Mejoras de Atelier",
    bumpsSubtitle: "Combina funciones exclusivas para invitados con tu Pase — pago único y activación instantánea.",
    bumpsSelectedLabel: "Extras seleccionados",
    bespoke: {
      eyebrow: "Atelier a Medida & Concierge",
      title: "¿Prefieres diseño único o servicio llave en mano?",
      subtitle: "Desde configuración en 24h hasta ilustración del lugar o acceso VIP — reserva o solicita presupuesto.",
    },
    partner: {
      eyebrow: "Para Wedding Planners, Salones y Fotógrafos",
      title: "¿Más de 20 eventos al año? Tarifas para Partners.",
      packCta: "Comprar Pack 10× Royal (€390)",
      monthlyCta: "Solicitar acuerdo partner",
    },
    requestForm: {
      eyebrow: "Solicitud Directa",
      title: "Solicitar invitación a medida",
      submitLabel: "Enviar solicitud",
      successTitle: "Solicitud recibida",
    },
    guestModules: {
      vipEyebrow: "Invitación Personal",
      vipSeatsLabel: "Plazas reservadas",
      vipTableLabel: "Tu mesa",
      multiEventTitle: "Eventos y Ubicaciones",
      seatingTitle: "Encuentra tu mesa",
      seatingButton: "Buscar mesa",
      seatingTablePrefix: "Mesa",
      giftEyebrow: "Deseos y Regalos",
      giftCopyIban: "Copiar IBAN",
      giftCopied: "IBAN copiado",
    },
    studioExtras: {
      tabLabel: "Extras & Print",
      unlockedBadge: "Activo",
    },
  },
  IT: {
    bumpsTitle: "Extra & Upgrade Atelier",
    bumpsSubtitle: "Aggiungi moduli esclusivi direttamente al tuo Pass — pagamento unico, attivazione immediata.",
    bumpsSelectedLabel: "Extra selezionati",
    bespoke: {
      eyebrow: "Atelier Su Misura & Concierge",
      title: "Desideri un design unico o un servizio chiavi in mano?",
    },
    partner: {
      eyebrow: "Per Wedding Planner, Location e Fotografi",
      title: "Oltre 20 eventi l'anno? Tariffe Partner dedicate.",
      packCta: "Acquista Pack 10× Royal (€390)",
      monthlyCta: "Richiedi accordo partner",
    },
    requestForm: {
      title: "Richiedi un progetto su misura",
      submitLabel: "Invia richiesta",
      successTitle: "Richiesta ricevuta",
    },
    guestModules: {
      vipEyebrow: "Invito Personale",
      vipSeatsLabel: "Posti riservati",
      vipTableLabel: "Il tuo tavolo",
      seatingTitle: "Trova il tuo tavolo",
      seatingButton: "Cerca tavolo",
      seatingTablePrefix: "Tavolo",
      giftCopyIban: "Copia IBAN",
      giftCopied: "IBAN copiato",
    },
    studioExtras: { tabLabel: "Extra & Stampa", unlockedBadge: "Attivo" },
  },
  NL: {
    bumpsTitle: "Optionele Atelier Add-Ons",
    bumpsSubtitle: "Voeg direct extra gastfuncties toe aan je Event Pass — eenmalige betaling, direct actief.",
    bumpsSelectedLabel: "Gekozen add-ons",
    partner: {
      eyebrow: "Voor Weddingplanners, Zalen & Fotografen",
      packCta: "Koop 10× Royal Partner Pakket (€390)",
      monthlyCta: "Partnervoorwaarden aanvragen",
    },
    requestForm: {
      title: "Vraag een ontwerp op maat aan",
      submitLabel: "Aanvraag versturen",
      successTitle: "Aanvraag ontvangen",
    },
    guestModules: {
      vipEyebrow: "Persoonlijke Uitnodiging",
      vipSeatsLabel: "Gereserveerde plaatsen",
      vipTableLabel: "Jouw tafel",
      seatingTitle: "Vind je tafel",
      seatingButton: "Zoek tafel",
      seatingTablePrefix: "Tafel",
      giftCopyIban: "IBAN kopiëren",
      giftCopied: "IBAN gekopieerd",
    },
    studioExtras: { tabLabel: "Extra's & Print", unlockedBadge: "Actief" },
  },
  RU: {
    bumpsTitle: "Дополнительные опции Ателье",
    bumpsSubtitle: "Добавьте премиум-функции для гостей к вашему пропуску — разовая оплата, мгновенная активация.",
    bumpsSelectedLabel: "Выбранные опции",
    partner: {
      eyebrow: "Для организаторов, залов и фотографов",
      packCta: "Купить пакет 10× Royal (€390)",
      monthlyCta: "Запросить партнёрство",
    },
    requestForm: {
      title: "Запросить индивидуальный дизайн",
      submitLabel: "Отправить заявку",
      successTitle: "Заявка получена",
    },
    guestModules: {
      vipEyebrow: "Персональное приглашение",
      vipSeatsLabel: "Забронировано мест",
      vipTableLabel: "Ваш стол",
      seatingTitle: "Найти свой стол",
      seatingButton: "Найти стол",
      seatingTablePrefix: "Стол",
      giftCopyIban: "Копировать IBAN",
      giftCopied: "IBAN скопирован",
    },
    studioExtras: { tabLabel: "Опции и Печать", unlockedBadge: "Активно" },
  },
  PL: {
    bumpsTitle: "Opcjonalne Dodatki Atelier",
    bumpsSubtitle: "Dodaj zaawansowane funkcje dla gości jednym kliknięciem — jednorazowa opłata.",
    bumpsSelectedLabel: "Wybrane dodatki",
    partner: {
      eyebrow: "Dla Wedding Plannerów, Sal i Fotografów",
      packCta: "Kup pakiet 10× Royal (€390)",
      monthlyCta: "Zapytaj o partnerstwo",
    },
    requestForm: {
      title: "Poproś o projekt indywidualny",
      submitLabel: "Wyślij zapytanie",
      successTitle: "Zapytanie otrzymane",
    },
    guestModules: {
      vipEyebrow: "Osobiste Zaproszenie",
      vipSeatsLabel: "Zarezerwowane miejsca",
      vipTableLabel: "Twój stolik",
      seatingTitle: "Znajdź swój stolik",
      seatingButton: "Szukaj stolika",
      seatingTablePrefix: "Stolik",
      giftCopyIban: "Kopiuj IBAN",
      giftCopied: "Skopiowano IBAN",
    },
    studioExtras: { tabLabel: "Dodatki & Druk", unlockedBadge: "Aktywne" },
  },
  PT: {
    bumpsTitle: "Extras e Upgrades Atelier",
    bumpsSubtitle: "Adicione recursos exclusivos para convidados diretamente ao seu Passe — pagamento único.",
    bumpsSelectedLabel: "Extras selecionados",
    partner: {
      eyebrow: "Para Assessores, Espaços e Fotógrafos",
      packCta: "Comprar Pacote 10× Royal (€390)",
      monthlyCta: "Solicitar parceria",
    },
    requestForm: {
      title: "Solicitar convite sob medida",
      submitLabel: "Enviar solicitação",
      successTitle: "Solicitação recebida",
    },
    guestModules: {
      vipEyebrow: "Convite Pessoal",
      vipSeatsLabel: "Lugares reservados",
      vipTableLabel: "Sua mesa",
      seatingTitle: "Encontre sua mesa",
      seatingButton: "Buscar mesa",
      seatingTablePrefix: "Mesa",
      giftCopyIban: "Copiar IBAN",
      giftCopied: "IBAN copiado",
    },
    studioExtras: { tabLabel: "Extras & Impressão", unlockedBadge: "Ativo" },
  },
  SQ: {
    bumpsTitle: "Shtesa & Përmirësime Atelier",
    bumpsSubtitle: "Shtoni veçori ekskluzive për të ftuarit me pagesë njëherësh dhe aktivizim të menjëhershëm.",
    bumpsSelectedLabel: "Shtesat e zgjedhura",
    partner: {
      eyebrow: "Për Organizatorë, Salla & Fotografë",
      packCta: "Bli Paketën 10× Royal (€390)",
      monthlyCta: "Kërko marrëveshje partneriteti",
    },
    requestForm: {
      title: "Kërko dizajn të personalizuar",
      submitLabel: "Dërgo kërkesën",
      successTitle: "Kërkesa u mor",
    },
    guestModules: {
      vipEyebrow: "Ftesë Personale",
      vipSeatsLabel: "Vende të rezervuara",
      vipTableLabel: "Tavolina juaj",
      seatingTitle: "Gjeni tavolinën tuaj",
      seatingButton: "Kërko tavolinën",
      seatingTablePrefix: "Tavolina",
      giftCopyIban: "Kopjo IBAN",
      giftCopied: "IBAN u kopjua",
    },
    studioExtras: { tabLabel: "Shtesa & Print", unlockedBadge: "Aktiv" },
  },
};
