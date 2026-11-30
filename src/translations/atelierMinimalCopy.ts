import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<Locale, VelvetChampagneCopy> = {
  EN: { scrollCue: "Scroll", chapterDate: "The Date", chapterPlace: "The Place", chapterEvening: "The Programme", chapterReply: "Your Reply", replyLead: "Will you be there?", until: "until the opening" },
  DE: { scrollCue: "Scrollen", chapterDate: "Das Datum", chapterPlace: "Der Ort", chapterEvening: "Das Programm", chapterReply: "Eure Antwort", replyLead: "Seid ihr dabei?", until: "bis zur Eröffnung" },
  TR: { scrollCue: "Kaydır", chapterDate: "Tarih", chapterPlace: "Mekân", chapterEvening: "Program", chapterReply: "Yanıtınız", replyLead: "Bizimle olacak mısınız?", until: "açılışa kalan" },
  AR: { scrollCue: "مرّر للأسفل", chapterDate: "التاريخ", chapterPlace: "المكان", chapterEvening: "البرنامج", chapterReply: "ردكم الكريم", replyLead: "هل ستكونون معنا؟", until: "حتى الافتتاح" },
  FR: { scrollCue: "Défiler", chapterDate: "La Date", chapterPlace: "Le Lieu", chapterEvening: "Le Programme", chapterReply: "Votre Réponse", replyLead: "Serez-vous des nôtres ?", until: "avant l'ouverture" },
  ES: { scrollCue: "Deslizar", chapterDate: "La Fecha", chapterPlace: "El Lugar", chapterEvening: "El Programa", chapterReply: "Tu Respuesta", replyLead: "¿Nos acompañarás?", until: "hasta la apertura" },
  IT: { scrollCue: "Scorri", chapterDate: "La Data", chapterPlace: "Il Luogo", chapterEvening: "Il Programma", chapterReply: "La Tua Risposta", replyLead: "Ci sarete?", until: "all'inizio" },
  NL: { scrollCue: "Scroll", chapterDate: "De Datum", chapterPlace: "De Locatie", chapterEvening: "Het Programma", chapterReply: "Jullie Reactie", replyLead: "Zijn jullie erbij?", until: "tot de opening" },
  RU: { scrollCue: "Листайте", chapterDate: "Дата", chapterPlace: "Место", chapterEvening: "Программа", chapterReply: "Ваш Ответ", replyLead: "Вы будете с нами?", until: "до открытия" },
  PL: { scrollCue: "Przewiń", chapterDate: "Data", chapterPlace: "Miejsce", chapterEvening: "Program", chapterReply: "Wasza Odpowiedź", replyLead: "Czy będziecie z nami?", until: "do rozpoczęcia" },
  PT: { scrollCue: "Deslizar", chapterDate: "A Data", chapterPlace: "O Local", chapterEvening: "O Programa", chapterReply: "A Sua Resposta", replyLead: "Vai estar presente?", until: "até à abertura" },
  SQ: { scrollCue: "Rrëshqit", chapterDate: "Data", chapterPlace: "Vendi", chapterEvening: "Programi", chapterReply: "Përgjigjja Juaj", replyLead: "A do të jeni aty?", until: "deri në fillim" },
};

export function getAtelierMinimalCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale] ?? COPY.EN;
}
