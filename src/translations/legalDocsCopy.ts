import { SUPPORT_EMAIL } from "@/lib/constants";
import type { Locale } from "@/lib/localeCatalog";

export interface LegalDocsCopy {
  legal: readonly string[];
  privacy: readonly string[];
  terms: readonly string[];
}

const LEGAL_DOCS: Record<Locale, LegalDocsCopy> = {
  EN: {
    legal: [
      "Operator: Pycie · Emre Ak (https://pycie.com)",
      `Contact: ${SUPPORT_EMAIL} · Platform: https://elegant-invites.com`,
      "All digital stationery suites, templates, and software infrastructure are protected by copyright.",
    ],
    privacy: [
      "We process account credentials, invitation metadata, and guest RSVP submissions strictly to operate your digital invitation.",
      "Authentication cookies use httpOnly, SameSite=Lax, and rotating server-side session tokens.",
      `Privacy inquiries: ${SUPPORT_EMAIL}.`,
    ],
    terms: [
      "Essential (€29), Signature (€49), and Royal (€79) event passes are one-time digital product licenses per event.",
      "Payments are processed securely via Stripe. Access to Studio features activates immediately upon confirmed checkout.",
      "Hosts are responsible for the accuracy of event dates, venue details, and invited guest communications.",
    ],
  },
  DE: {
    legal: [
      "Betreiber: Pycie · Emre Ak (https://pycie.com)",
      `Kontakt: ${SUPPORT_EMAIL} · Plattform: https://elegant-invites.com`,
      "Alle digitalen Papeterie-Kollektionen, Vorlagen und Software-Komponenten unterliegen dem Urheberrecht.",
    ],
    privacy: [
      "Wir verarbeiten Kontodaten, Einladungs-Metadaten und Gäste-RSVPs ausschließlich zum Betrieb deiner digitalen Einladung.",
      "Authentifizierungs-Cookies nutzen httpOnly, SameSite=Lax sowie rotierende serverseitige Sitzungstoken.",
      `Datenschutzanfragen: ${SUPPORT_EMAIL}.`,
    ],
    terms: [
      "Die Event-Pässe Essential (29 €), Signature (49 €) und Royal (79 €) sind einmalige digitale Produktlizenzen pro Veranstaltung.",
      "Die Zahlungsabwicklung erfolgt sicher über Stripe. Der Studio-Zugang wird direkt nach Zahlungsbestätigung freigeschaltet.",
      "Gastgeber sind für die Richtigkeit von Veranstaltungsdaten, Ortsangaben und versendeten Gästelinks verantwortlich.",
    ],
  },
  TR: {
    legal: [
      "İşletmeci: Pycie · Emre Ak (https://pycie.com)",
      `İletişim: ${SUPPORT_EMAIL} · Platform: https://elegant-invites.com`,
      "Tüm dijital davetiye koleksiyonları, şablonlar ve yazılım altyapısı telif hakkı ile korunmaktadır.",
    ],
    privacy: [
      "Hesap bilgilerini, davetiye içeriklerini ve misafir LCV yanıtlarını yalnızca dijital davetiyenizi çalıştırmak için işliyoruz.",
      "Oturum çerezleri httpOnly, SameSite=Lax ve sunucu taraflı dönen oturum anahtarları kullanır.",
      `Gizlilik talepleri için: ${SUPPORT_EMAIL}.`,
    ],
    terms: [
      "Essential (€29), Signature (€49) ve Royal (€79) etkinlik paketleri her etkinlik için tek seferlik dijital lisanslardır.",
      "Ödemeler Stripe üzerinden güvenle işlenir. Stüdyo özellikleri ödeme onaylandığı anda aktif olur.",
      "Etkinlik tarihleri, mekan bilgileri ve misafirlere iletilen içeriklerin doğruluğundan davet sahibi sorumludur.",
    ],
  },
  AR: {
    legal: [
      "المشغّل: Pycie · Emre Ak (https://pycie.com)",
      `التواصل: ${SUPPORT_EMAIL} · المنصة: https://elegant-invites.com`,
      "جميع مجموعات الدعوات الرقمية والقوالب والبنية البرمجية محمية بموجب حقوق النشر.",
    ],
    privacy: [
      "نعالج بيانات الحساب وتفاصيل الدعوة وردود حضور الضيوف حصرياً لتشغيل دعوتك الرقمية.",
      "تستخدم ملفات تعريف الارتباط للجلسات تقنية httpOnly و SameSite=Lax مع رموز جلسة متجددة على الخادم.",
      `استفسارات الخصوصية: ${SUPPORT_EMAIL}.`,
    ],
    terms: [
      "تُعد باقات Essential (29€) و Signature (49€) و Royal (79€) تراخيص رقمية لمرة واحدة لكل مناسبة.",
      "تتم معالجة المدفوعات بأمان عبر Stripe، وتُفعّل ميزات الاستوديو فور تأكيد الدفع.",
      "يتحمل المضيف مسؤولية دقة تواريخ الحفل ومعلومات الموقع والمحتوى المرسل للضيوف.",
    ],
  },
  FR: {
    legal: [
      "Éditeur : Pycie · Emre Ak (https://pycie.com)",
      `Contact : ${SUPPORT_EMAIL} · Plateforme : https://elegant-invites.com`,
      "Toutes les suites de papeterie digitale, modèles et infrastructures logicielles sont protégés par le droit d'auteur.",
    ],
    privacy: [
      "Nous traitons vos identifiants, les détails d'invitation et les réponses RSVP uniquement pour faire fonctionner votre invitation.",
      "Les cookies de session utilisent httpOnly, SameSite=Lax et des jetons rotatifs côté serveur.",
      `Questions de confidentialité : ${SUPPORT_EMAIL}.`,
    ],
    terms: [
      "Les pass Essential (29 €), Signature (49 €) et Royal (79 €) sont des licences numériques uniques par événement.",
      "Les paiements sont traités de manière sécurisée via Stripe. L'accès au Studio est activé dès la confirmation du paiement.",
      "Les hôtes sont responsables de l'exactitude des dates, lieux et informations partagées avec leurs invités.",
    ],
  },
  ES: {
    legal: [
      "Titular: Pycie · Emre Ak (https://pycie.com)",
      `Contacto: ${SUPPORT_EMAIL} · Plataforma: https://elegant-invites.com`,
      "Todas las colecciones digitales, plantillas e infraestructura de software están protegidas por derechos de autor.",
    ],
    privacy: [
      "Tratamos credenciales de cuenta, metadatos de invitación y confirmaciones RSVP únicamente para operar tu invitación.",
      "Las cookies de autenticación utilizan httpOnly, SameSite=Lax y rotación de tokens en servidor.",
      `Consultas de privacidad: ${SUPPORT_EMAIL}.`,
    ],
    terms: [
      "Los pases Essential (29 €), Signature (49 €) y Royal (79 €) son licencias digitales de pago único por evento.",
      "Los pagos se procesan de forma segura con Stripe. Las funciones del Estudio se activan inmediatamente tras confirmar el pago.",
      "Los anfitriones son responsables de la exactitud de las fechas, ubicaciones y comunicaciones enviadas.",
    ],
  },
  IT: {
    legal: [
      "Gestore: Pycie · Emre Ak (https://pycie.com)",
      `Contatto: ${SUPPORT_EMAIL} · Piattaforma: https://elegant-invites.com`,
      "Tutte le suite digitali, i modelli e l'infrastruttura software sono protetti dal diritto d'autore.",
    ],
    privacy: [
      "Trattiamo credenziali account, dati dell'invito e conferme RSVP esclusivamente per erogare il servizio.",
      "I cookie di autenticazione utilizzano httpOnly, SameSite=Lax e token di sessione a rotazione lato server.",
      `Richieste sulla privacy: ${SUPPORT_EMAIL}.`,
    ],
    terms: [
      "I pass Essential (29 €), Signature (49 €) e Royal (79 €) sono licenze digitali una tantum per singolo evento.",
      "I pagamenti sono elaborati in sicurezza tramite Stripe. Le funzioni Studio si attivano subito dopo la conferma.",
      "Gli host sono responsabili dell'accuratezza di date, indirizzi e comunicazioni agli invitati.",
    ],
  },
  NL: {
    legal: [
      "Beheerder: Pycie · Emre Ak (https://pycie.com)",
      `Contact: ${SUPPORT_EMAIL} · Platform: https://elegant-invites.com`,
      "Alle digitale ontwerpen, sjablonen en software-infrastructuur zijn auteursrechtelijk beschermd.",
    ],
    privacy: [
      "Wij verwerken accountgegevens, uitnodigingsinformatie en RSVP-reacties uitsluitend voor het aanbieden van jouw uitnodiging.",
      "Sessiecookies maken gebruik van httpOnly, SameSite=Lax en roterende server-side tokens.",
      `Privacyvragen: ${SUPPORT_EMAIL}.`,
    ],
    terms: [
      "De passes Essential (€29), Signature (€49) en Royal (€79) zijn eenmalige digitale licenties per evenement.",
      "Betalingen verlopen veilig via Stripe. Studio-functies worden direct na bevestiging geactiveerd.",
      "Organisatoren zijn zelf verantwoordelijk voor de juistheid van datums, locaties en verzonden teksten.",
    ],
  },
  RU: {
    legal: [
      "Оператор: Pycie · Emre Ak (https://pycie.com)",
      `Контакт: ${SUPPORT_EMAIL} · Платформа: https://elegant-invites.com`,
      "Все коллекции цифровых приглашений, шаблоны и программная инфраструктура защищены авторским правом.",
    ],
    privacy: [
      "Мы обрабатываем данные учётной записи, метаданные приглашений и ответы RSVP исключительно для работы вашего приглашения.",
      "Сессионные cookie используют httpOnly, SameSite=Lax и ротируемые серверные токены.",
      `Вопросы по конфиденциальности: ${SUPPORT_EMAIL}.`,
    ],
    terms: [
      "Пакеты Essential (€29), Signature (€49) и Royal (€79) являются разовыми цифровыми лицензиями на одно событие.",
      "Платежи безопасно обрабатываются через Stripe. Доступ к функциям Студии открывается сразу после подтверждения оплаты.",
      "Организаторы несут ответственность за точность дат, адресов и текстов для гостей.",
    ],
  },
  PL: {
    legal: [
      "Operator: Pycie · Emre Ak (https://pycie.com)",
      `Kontakt: ${SUPPORT_EMAIL} · Platforma: https://elegant-invites.com`,
      "Wszystkie kolekcje zaproszeń cyfrowych, szablony i oprogramowanie są chronione prawem autorskim.",
    ],
    privacy: [
      "Przetwarzamy dane konta, metadane zaproszeń oraz odpowiedzi RSVP wyłącznie w celu obsługi Twojego zaproszenia.",
      "Pliki cookie uwierzytelniania korzystają z httpOnly, SameSite=Lax oraz rotowanych tokenów serwerowych.",
      `Pytania o prywatność: ${SUPPORT_EMAIL}.`,
    ],
    terms: [
      "Pakiety Essential (€29), Signature (€49) i Royal (€79) to jednorazowe licencje cyfrowe na jedno wydarzenie.",
      "Płatności są bezpiecznie obsługiwane przez Stripe. Funkcje Studia aktywują się natychmiast po potwierdzeniu płatności.",
      "Organizatorzy odpowiadają za poprawność dat, lokalizacji i treści przekazywanych gościom.",
    ],
  },
  PT: {
    legal: [
      "Operador: Pycie · Emre Ak (https://pycie.com)",
      `Contacto: ${SUPPORT_EMAIL} · Plataforma: https://elegant-invites.com`,
      "Todas as coleções digitais, modelos e infraestrutura de software estão protegidos por direitos de autor.",
    ],
    privacy: [
      "Tratamos credenciais da conta, dados do convite e respostas RSVP exclusivamente para operar o seu convite digital.",
      "Os cookies de autenticação utilizam httpOnly, SameSite=Lax e tokens rotativos no servidor.",
      `Questões de privacidade: ${SUPPORT_EMAIL}.`,
    ],
    terms: [
      "Os passes Essential (€29), Signature (€49) e Royal (€79) são licenças digitais únicas por evento.",
      "Os pagamentos são processados em segurança via Stripe. O acesso às funções do Estúdio ativa-se imediatamente após confirmação.",
      "Os anfitriões são responsáveis pela exatidão das datas, moradas e comunicações enviadas.",
    ],
  },
  SQ: {
    legal: [
      "Operatori: Pycie · Emre Ak (https://pycie.com)",
      `Kontakt: ${SUPPORT_EMAIL} · Platforma: https://elegant-invites.com`,
      "Të gjitha koleksionet digjitale, modelet dhe infrastruktura softuerike mbrohen nga e drejta e autorit.",
    ],
    privacy: [
      "Ne përpunojmë të dhënat e llogarisë, detajet e ftesës dhe përgjigjet RSVP vetëm për funksionimin e ftesës suaj digjitale.",
      "Cookies e sesionit përdorin httpOnly, SameSite=Lax dhe çelësa të sigurt serveri me rrotullim.",
      `Pyetje për privatësinë: ${SUPPORT_EMAIL}.`,
    ],
    terms: [
      "Paketat Essential (29 €), Signature (49 €) dhe Royal (79 €) janë licenca digjitale me pagesë të vetme për një event.",
      "Pagesat përpunohen me siguri përmes Stripe. Funksionet e Studios aktivizohen menjëherë pas konfirmimit.",
      "Organizatorët janë përgjegjës për saktësinë e datave, adresave dhe njoftimeve për të ftuarit.",
    ],
  },
};

export function getLegalDocsCopy(locale: Locale): LegalDocsCopy {
  return LEGAL_DOCS[locale] ?? LEGAL_DOCS.EN;
}
