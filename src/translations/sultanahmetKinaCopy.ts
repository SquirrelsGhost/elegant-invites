import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<Locale, VelvetChampagneCopy> = {
  EN: { scrollCue: "Scroll", chapterDate: "The Henna Night", chapterPlace: "The Place", chapterEvening: "The Evening", chapterReply: "Your Reply", replyLead: "Light a candle with us", until: "until the henna night" },
  DE: { scrollCue: "Scrollen", chapterDate: "Die Henna-Nacht", chapterPlace: "Der Ort", chapterEvening: "Der Abend", chapterReply: "Deine Antwort", replyLead: "Zünde mit uns eine Kerze an", until: "bis zur Henna-Nacht" },
  TR: { scrollCue: "Kaydır", chapterDate: "Kına Gecesi", chapterPlace: "Mekân", chapterEvening: "Gecenin Akışı", chapterReply: "Yanıtınız", replyLead: "Mumumuzu birlikte yakalım", until: "kına yakılana dek" },
  AR: { scrollCue: "مرّر للأسفل", chapterDate: "ليلة الحناء", chapterPlace: "المكان", chapterEvening: "برنامج الأمسية", chapterReply: "ردكم الكريم", replyLead: "أضيئوا الشموع معنا في هذه الليلة", until: "حتى ليلة الحناء" },
  FR: { scrollCue: "Défiler", chapterDate: "La Nuit du Henné", chapterPlace: "Le Lieu", chapterEvening: "La Soirée", chapterReply: "Votre Réponse", replyLead: "Allumez une bougie avec nous", until: "jusqu'à la nuit du henné" },
  ES: { scrollCue: "Deslizar", chapterDate: "La Noche de Henna", chapterPlace: "El Lugar", chapterEvening: "La Velada", chapterReply: "Tu Respuesta", replyLead: "Enciende una vela con nosotros", until: "hasta la noche de henna" },
  IT: { scrollCue: "Scorri", chapterDate: "La Notte dell'Henné", chapterPlace: "Il Luogo", chapterEvening: "La Serata", chapterReply: "La Tua Risposta", replyLead: "Accendi una candela con noi", until: "alla notte dell'henné" },
  NL: { scrollCue: "Scroll", chapterDate: "De Hennanacht", chapterPlace: "De Locatie", chapterEvening: "De Avond", chapterReply: "Jullie Reactie", replyLead: "Steek samen met ons een kaarsje aan", until: "tot de hennanacht" },
  RU: { scrollCue: "Листайте", chapterDate: "Ночь Хны", chapterPlace: "Место", chapterEvening: "Вечер", chapterReply: "Ваш Ответ", replyLead: "Зажгите свечу вместе с нами", until: "до ночи хны" },
  PL: { scrollCue: "Przewiń", chapterDate: "Noc Henny", chapterPlace: "Miejsce", chapterEvening: "Wieczór", chapterReply: "Wasza Odpowiedź", replyLead: "Zapalcie z nami świecę", until: "do nocy henny" },
  PT: { scrollCue: "Deslizar", chapterDate: "A Noite de Henna", chapterPlace: "O Lugar", chapterEvening: "A Noite", chapterReply: "A Sua Resposta", replyLead: "Acenda uma vela connosco", until: "até à noite de henna" },
  SQ: { scrollCue: "Rrëshqit", chapterDate: "Nata e Kënajes", chapterPlace: "Vendi", chapterEvening: "Mbrëmja", chapterReply: "Përgjigjja Juaj", replyLead: "Ndizni një qiri me ne", until: "deri në natën e kënajes" },
};

export function getSultanahmetKinaCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale] ?? COPY.EN;
}
