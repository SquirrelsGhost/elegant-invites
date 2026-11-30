import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<Locale, VelvetChampagneCopy> = {
  EN: { scrollCue: "Scroll", chapterDate: "Save the Date", chapterPlace: "The Château", chapterEvening: "The Day", chapterReply: "Reply Card", replyLead: "Kindly reply, we would love to have you there", until: "until we say yes" },
  DE: { scrollCue: "Scrollen", chapterDate: "Merkt euch den Tag", chapterPlace: "Das Schloss", chapterEvening: "Der Tag", chapterReply: "Antwortkarte", replyLead: "Wir freuen uns auf eure Antwort", until: "bis wir Ja sagen" },
  TR: { scrollCue: "Kaydır", chapterDate: "Tarihi Not Edin", chapterPlace: "Şato", chapterEvening: "Gün", chapterReply: "Yanıt Kartı", replyLead: "Yanıtınızı bekliyoruz, sizi aramızda görmek isteriz", until: "evet diyene kadar" },
  AR: { scrollCue: "مرّر للأسفل", chapterDate: "احفظوا التاريخ", chapterPlace: "القصر", chapterEvening: "اليوم السعيد", chapterReply: "بطاقة الرد", replyLead: "يسعدنا تأكيد حضوركم لنحتفل معاً", until: "حتى نقول نعم" },
  FR: { scrollCue: "Défiler", chapterDate: "Réservez la Date", chapterPlace: "Le Château", chapterEvening: "La Journée", chapterReply: "Carte Réponse", replyLead: "Nous serions ravis de vous compter parmi nous", until: "jusqu'au grand oui" },
  ES: { scrollCue: "Deslizar", chapterDate: "Reserva la Fecha", chapterPlace: "El Château", chapterEvening: "El Gran Día", chapterReply: "Tarjeta de Respuesta", replyLead: "Nos encantará contar con tu presencia", until: "hasta decir sí" },
  IT: { scrollCue: "Scorri", chapterDate: "Save the Date", chapterPlace: "Il Castello", chapterEvening: "La Giornata", chapterReply: "Cartolina RSVP", replyLead: "Saremmo felici di avervi con noi", until: "al nostro sì" },
  NL: { scrollCue: "Scroll", chapterDate: "Noteer de Datum", chapterPlace: "Het Kasteel", chapterEvening: "De Dag", chapterReply: "Antwoordkaart", replyLead: "We ontvangen graag jullie reactie", until: "tot ons jawoord" },
  RU: { scrollCue: "Листайте", chapterDate: "Сохраните Дату", chapterPlace: "Замок", chapterEvening: "Этот День", chapterReply: "Карточка Ответа", replyLead: "Будем счастливы видеть вас рядом", until: "до нашего «да»" },
  PL: { scrollCue: "Przewiń", chapterDate: "Zapiszcie Datę", chapterPlace: "Pałac", chapterEvening: "Ten Dzień", chapterReply: "Karta Odpowiedzi", replyLead: "Będzie nam niezwykle miło gościć Was tego dnia", until: "nim powiemy tak" },
  PT: { scrollCue: "Deslizar", chapterDate: "Reserve a Data", chapterPlace: "O Château", chapterEvening: "O Dia", chapterReply: "Cartão de Resposta", replyLead: "Teríamos todo o gosto em contar consigo", until: "até dizermos sim" },
  SQ: { scrollCue: "Rrëshqit", chapterDate: "Ruani Datën", chapterPlace: "Kështjella", chapterEvening: "Dita", chapterReply: "Karta e Përgjigjes", replyLead: "Do të ishim të lumtur t'ju kishim pranë nesh", until: "deri sa të themi po" },
};

export function getPeonyAquarelleCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale] ?? COPY.EN;
}
