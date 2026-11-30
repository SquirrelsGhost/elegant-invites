import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<Locale, VelvetChampagneCopy> = {
  EN: { scrollCue: "Scroll", chapterDate: "The Day", chapterPlace: "On the Bosphorus", chapterEvening: "The Celebration", chapterReply: "Your Reply", replyLead: "Share this joy with us", until: "until we celebrate" },
  DE: { scrollCue: "Scrollen", chapterDate: "Der Tag", chapterPlace: "Am Bosporus", chapterEvening: "Das Fest", chapterReply: "Deine Antwort", replyLead: "Teilt diese Freude mit uns", until: "bis wir feiern" },
  TR: { scrollCue: "Kaydır", chapterDate: "O Gün", chapterPlace: "Boğaz'da", chapterEvening: "Kutlama", chapterReply: "Yanıtınız", replyLead: "Bu mutluluğu bizimle paylaşın", until: "kutlamaya kalan" },
  AR: { scrollCue: "مرّر للأسفل", chapterDate: "اليوم", chapterPlace: "على ضفاف البوسفور", chapterEvening: "الاحتفال", chapterReply: "ردكم الكريم", replyLead: "شاركونا هذه الفرحة الغامرة", until: "حتى يوم الاحتفال" },
  FR: { scrollCue: "Défiler", chapterDate: "Le Jour", chapterPlace: "Sur le Bosphore", chapterEvening: "La Célébration", chapterReply: "Votre Réponse", replyLead: "Partagez cette joie avec nous", until: "avant la fête" },
  ES: { scrollCue: "Deslizar", chapterDate: "El Día", chapterPlace: "En el Bósforo", chapterEvening: "La Celebración", chapterReply: "Tu Respuesta", replyLead: "Comparte esta alegría con nosotros", until: "hasta celebrar" },
  IT: { scrollCue: "Scorri", chapterDate: "Il Giorno", chapterPlace: "Sul Bosforo", chapterEvening: "La Festa", chapterReply: "La Tua Risposta", replyLead: "Condividi con noi questa gioia", until: "alla festa" },
  NL: { scrollCue: "Scroll", chapterDate: "De Dag", chapterPlace: "Aan de Bosporus", chapterEvening: "Het Feest", chapterReply: "Jullie Reactie", replyLead: "Deel deze vreugde met ons", until: "tot het feest begint" },
  RU: { scrollCue: "Листайте", chapterDate: "Этот День", chapterPlace: "На Босфоре", chapterEvening: "Торжество", chapterReply: "Ваш Ответ", replyLead: "Разделите эту радость с нами", until: "до праздника" },
  PL: { scrollCue: "Przewiń", chapterDate: "Ten Dzień", chapterPlace: "Nad Bosforem", chapterEvening: "Uroczystość", chapterReply: "Wasza Odpowiedź", replyLead: "Podzielcie się z nami tą radością", until: "do świętowania" },
  PT: { scrollCue: "Deslizar", chapterDate: "O Dia", chapterPlace: "No Bósforo", chapterEvening: "A Celebração", chapterReply: "A Sua Resposta", replyLead: "Partilhe esta alegria connosco", until: "até à celebração" },
  SQ: { scrollCue: "Rrëshqit", chapterDate: "Dita", chapterPlace: "Në Bosfor", chapterEvening: "Festa", chapterReply: "Përgjigjja Juaj", replyLead: "Ndani këtë gëzim me ne", until: "deri në festë" },
};

export function getBosphorusImperialCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale] ?? COPY.EN;
}
