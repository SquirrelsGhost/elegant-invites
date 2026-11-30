import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<Locale, VelvetChampagneCopy> = {
  EN: { scrollCue: "The play begins", chapterDate: "Lantern Night", chapterPlace: "The Stage", chapterEvening: "Acts of the Evening", chapterReply: "Before the Curtain Falls", replyLead: "Take your seat at our celebration", until: "until the lamp is lit" },
  DE: { scrollCue: "Das Spiel beginnt", chapterDate: "Die Laternennacht", chapterPlace: "Die Bühne", chapterEvening: "Akte des Abends", chapterReply: "Bevor der Vorhang fällt", replyLead: "Nehmt Platz bei unserem Fest", until: "bis die Lampe brennt" },
  TR: { scrollCue: "Oyun başlıyor", chapterDate: "Fener Gecesi", chapterPlace: "Sahne", chapterEvening: "Gecenin Perdeleri", chapterReply: "Perde Kapanmadan", replyLead: "Şenliğimizde yerinizi alın", until: "ışığın yanmasına kalan" },
  AR: { scrollCue: "تبدأ الحكاية", chapterDate: "ليلة الفوانيس", chapterPlace: "المسرح", chapterEvening: "فصول الأمسية", chapterReply: "قبل إسدال الستار", replyLead: "احجزوا مقاعدكم في احتفالنا", until: "حتى يُضاء المصباح" },
  FR: { scrollCue: "Le spectacle commence", chapterDate: "Nuit des Lanternes", chapterPlace: "La Scène", chapterEvening: "Actes de la Soirée", chapterReply: "Avant le Baisser de Rideau", replyLead: "Prenez place à notre fête", until: "avant que la lampe s'allume" },
  ES: { scrollCue: "Comienza la función", chapterDate: "Noche de Faroles", chapterPlace: "El Escenario", chapterEvening: "Actos de la Velada", chapterReply: "Antes de Caer el Telón", replyLead: "Toma asiento en nuestra fiesta", until: "hasta encender la lámpara" },
  IT: { scrollCue: "Lo spettacolo inizia", chapterDate: "Notte delle Lanterne", chapterPlace: "Il Palcoscenico", chapterEvening: "Atti della Serata", chapterReply: "Prima che Cali il Sipario", replyLead: "Prendete posto alla nostra festa", until: "all'accensione della lanterna" },
  NL: { scrollCue: "Het spel begint", chapterDate: "Lantaarnnacht", chapterPlace: "Het Podium", chapterEvening: "Akten van de Avond", chapterReply: "Voor het Doek Valt", replyLead: "Neem plaats bij ons feest", until: "tot de lamp brandt" },
  RU: { scrollCue: "Представление начинается", chapterDate: "Ночь Фонарей", chapterPlace: "Сцена", chapterEvening: "Действия Вечера", chapterReply: "До Опускания Занавеса", replyLead: "Займите места на нашем празднике", until: "пока не зажжётся лампа" },
  PL: { scrollCue: "Spektakl się zaczyna", chapterDate: "Noc Lampionów", chapterPlace: "Scena", chapterEvening: "Akty Wieczoru", chapterReply: "Zanim Opadnie Kurtyna", replyLead: "Zajmijcie miejsca na naszej uroczystości", until: "nim zapłonie lampa" },
  PT: { scrollCue: "A peça começa", chapterDate: "Noite das Lanternas", chapterPlace: "O Palco", chapterEvening: "Atos da Noite", chapterReply: "Antes de o Pano Cair", replyLead: "Ocupe o seu lugar na nossa festa", until: "até a lanterna se acender" },
  SQ: { scrollCue: "Shfaqja nis", chapterDate: "Nata e Fenerëve", chapterPlace: "Skena", chapterEvening: "Aktet e Mbrëmjes", chapterReply: "Para se të Bierë Perdja", replyLead: "Zini vendin tuaj në festën tonë", until: "deri sa të ndizet llamba" },
};

export function getHayalPerdesiCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale] ?? COPY.EN;
}
