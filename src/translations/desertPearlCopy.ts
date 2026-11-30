import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<Locale, VelvetChampagneCopy> = {
  EN: { scrollCue: "Scroll", chapterDate: "The Golden Hour", chapterPlace: "The Oasis", chapterEvening: "Under the Stars", chapterReply: "Your Reply", replyLead: "Watch the sun go down with us", until: "until the sun sets" },
  DE: { scrollCue: "Scrollen", chapterDate: "Die goldene Stunde", chapterPlace: "Die Oase", chapterEvening: "Unter den Sternen", chapterReply: "Eure Antwort", replyLead: "Erlebt den Sonnenuntergang mit uns", until: "bis die Sonne untergeht" },
  TR: { scrollCue: "Kaydır", chapterDate: "Altın Saat", chapterPlace: "Vaha", chapterEvening: "Yıldızların Altında", chapterReply: "Yanıtınız", replyLead: "Gün batımını bizimle izleyin", until: "gün batımına kalan" },
  AR: { scrollCue: "مرّر للأسفل", chapterDate: "الساعة الذهبية", chapterPlace: "الواحة", chapterEvening: "تحت النجوم", chapterReply: "ردكم الكريم", replyLead: "شاهدوا غروب الشمس معنا", until: "حتى غروب الشمس" },
  FR: { scrollCue: "Défiler", chapterDate: "L'Heure Dorée", chapterPlace: "L'Oasis", chapterEvening: "Sous les Étoiles", chapterReply: "Votre Réponse", replyLead: "Contemplez le coucher du soleil avec nous", until: "jusqu'au coucher du soleil" },
  ES: { scrollCue: "Deslizar", chapterDate: "La Hora Dorada", chapterPlace: "El Oasis", chapterEvening: "Bajo las Estrellas", chapterReply: "Tu Respuesta", replyLead: "Contempla el atardecer con nosotros", until: "hasta el atardecer" },
  IT: { scrollCue: "Scorri", chapterDate: "L'Ora d'Oro", chapterPlace: "L'Oasi", chapterEvening: "Sotto le Stelle", chapterReply: "La Tua Risposta", replyLead: "Ammira il tramonto insieme a noi", until: "al tramonto" },
  NL: { scrollCue: "Scroll", chapterDate: "Het Gouden Uur", chapterPlace: "De Oase", chapterEvening: "Onder de Sterren", chapterReply: "Jullie Reactie", replyLead: "Beleef de zonsondergang met ons", until: "tot de zon ondergaat" },
  RU: { scrollCue: "Листайте", chapterDate: "Золотой Час", chapterPlace: "Оазис", chapterEvening: "Под Звёздами", chapterReply: "Ваш Ответ", replyLead: "Встретьте закат вместе с нами", until: "до заката солнца" },
  PL: { scrollCue: "Przewiń", chapterDate: "Złota Godzina", chapterPlace: "Oaza", chapterEvening: "Pod Gwiazdami", chapterReply: "Wasza Odpowiedź", replyLead: "Zobaczcie zachód słońca razem z nami", until: "do zachodu słońca" },
  PT: { scrollCue: "Deslizar", chapterDate: "A Hora Dourada", chapterPlace: "O Oásis", chapterEvening: "Sob as Estrelas", chapterReply: "A Sua Resposta", replyLead: "Veja o pôr do sol connosco", until: "até o sol se pôr" },
  SQ: { scrollCue: "Rrëshqit", chapterDate: "Ora e Artë", chapterPlace: "Oaza", chapterEvening: "Nën Yje", chapterReply: "Përgjigjja Juaj", replyLead: "Shijoni perëndimin e diellit me ne", until: "deri në perëndim" },
};

export function getDesertPearlCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale] ?? COPY.EN;
}
