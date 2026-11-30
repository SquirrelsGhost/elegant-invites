import type { Locale } from "@/lib/localeCatalog";

export interface VelvetChampagneCopy {
  scrollCue: string;
  chapterDate: string;
  chapterPlace: string;
  chapterEvening: string;
  chapterReply: string;
  replyLead: string;
  until: string;
}

const COPY: Record<Locale, VelvetChampagneCopy> = {
  EN: { scrollCue: "Scroll", chapterDate: "The Day", chapterPlace: "The Place", chapterEvening: "The Evening", chapterReply: "Your Reply", replyLead: "Raise a glass with us", until: "until we celebrate" },
  DE: { scrollCue: "Scrollen", chapterDate: "Der Tag", chapterPlace: "Der Ort", chapterEvening: "Der Abend", chapterReply: "Deine Antwort", replyLead: "Stoß mit uns an", until: "bis wir feiern" },
  TR: { scrollCue: "Kaydır", chapterDate: "O Gün", chapterPlace: "Mekân", chapterEvening: "Akşam", chapterReply: "Yanıtınız", replyLead: "Bizimle kadeh kaldırın", until: "kutlamaya kalan" },
  AR: { scrollCue: "مرّر للأسفل", chapterDate: "اليوم", chapterPlace: "المكان", chapterEvening: "الأمسية", chapterReply: "ردكم الكريم", replyLead: "شاركونا نخب الفرح", until: "حتى نحتفل معاً" },
  FR: { scrollCue: "Défiler", chapterDate: "Le Jour", chapterPlace: "Le Lieu", chapterEvening: "La Soirée", chapterReply: "Votre Réponse", replyLead: "Levez votre verre avec nous", until: "avant de célébrer" },
  ES: { scrollCue: "Deslizar", chapterDate: "El Día", chapterPlace: "El Lugar", chapterEvening: "La Velada", chapterReply: "Tu Respuesta", replyLead: "Brinda con nosotros", until: "para celebrar juntos" },
  IT: { scrollCue: "Scorri", chapterDate: "Il Giorno", chapterPlace: "Il Luogo", chapterEvening: "La Serata", chapterReply: "La Tua Risposta", replyLead: "Brinda insieme a noi", until: "al nostro brindisi" },
  NL: { scrollCue: "Scroll", chapterDate: "De Dag", chapterPlace: "De Locatie", chapterEvening: "De Avond", chapterReply: "Jullie Reactie", replyLead: "Hef het glas met ons", until: "tot we samen vieren" },
  RU: { scrollCue: "Листайте", chapterDate: "Этот День", chapterPlace: "Место", chapterEvening: "Вечер", chapterReply: "Ваш Ответ", replyLead: "Поднимите бокал с нами", until: "до начала торжества" },
  PL: { scrollCue: "Przewiń", chapterDate: "Ten Dzień", chapterPlace: "Miejsce", chapterEvening: "Wieczór", chapterReply: "Wasza Odpowiedź", replyLead: "Wznieście z nami toast", until: "do wspólnego świętowania" },
  PT: { scrollCue: "Deslizar", chapterDate: "O Dia", chapterPlace: "O Lugar", chapterEvening: "A Noite", chapterReply: "A Sua Resposta", replyLead: "Brinde connosco", until: "até celebrarmos" },
  SQ: { scrollCue: "Rrëshqit", chapterDate: "Dita", chapterPlace: "Vendi", chapterEvening: "Mbrëmja", chapterReply: "Përgjigjja Juaj", replyLead: "Ngrini një dolli me ne", until: "deri në festën tonë" },
};

export function getVelvetChampagneCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale] ?? COPY.EN;
}
