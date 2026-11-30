import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<Locale, VelvetChampagneCopy> = {
  EN: { scrollCue: "Scroll", chapterDate: "When", chapterPlace: "Where", chapterEvening: "The Flow", chapterReply: "RSVP", replyLead: "Say yes to our yes", until: "until we say yes" },
  DE: { scrollCue: "Scrollen", chapterDate: "Wann", chapterPlace: "Wo", chapterEvening: "Der Ablauf", chapterReply: "Zusage", replyLead: "Sagt Ja zu unserem Ja", until: "bis wir Ja sagen" },
  TR: { scrollCue: "Kaydır", chapterDate: "Ne Zaman", chapterPlace: "Nerede", chapterEvening: "Akış", chapterReply: "LCV", replyLead: "Evetimize siz de evet deyin", until: "evet diyene kadar" },
  AR: { scrollCue: "مرّر للأسفل", chapterDate: "متى", chapterPlace: "أين", chapterEvening: "تسلسل اليوم", chapterReply: "تأكيد الحضور", replyLead: "شاركونا فرحتنا بقول نعم", until: "حتى نقول نعم" },
  FR: { scrollCue: "Défiler", chapterDate: "Quand", chapterPlace: "Où", chapterEvening: "Le Programme", chapterReply: "RSVP", replyLead: "Dites oui à notre oui", until: "jusqu'à notre oui" },
  ES: { scrollCue: "Deslizar", chapterDate: "Cuándo", chapterPlace: "Dónde", chapterEvening: "El Ritmo", chapterReply: "RSVP", replyLead: "Di sí a nuestro sí", until: "hasta decir sí" },
  IT: { scrollCue: "Scorri", chapterDate: "Quando", chapterPlace: "Dove", chapterEvening: "Il Flusso", chapterReply: "RSVP", replyLead: "Dite sì al nostro sì", until: "al nostro sì" },
  NL: { scrollCue: "Scroll", chapterDate: "Wanneer", chapterPlace: "Waar", chapterEvening: "Het Verloop", chapterReply: "RSVP", replyLead: "Zeg ja op ons jawoord", until: "tot ons jawoord" },
  RU: { scrollCue: "Листайте", chapterDate: "Когда", chapterPlace: "Где", chapterEvening: "Сценарий Дня", chapterReply: "RSVP", replyLead: "Скажите «да» нашему «да»", until: "до нашего «да»" },
  PL: { scrollCue: "Przewiń", chapterDate: "Kiedy", chapterPlace: "Gdzie", chapterEvening: "Przebieg", chapterReply: "RSVP", replyLead: "Powiedzcie tak naszemu tak", until: "nim powiemy tak" },
  PT: { scrollCue: "Deslizar", chapterDate: "Quando", chapterPlace: "Onde", chapterEvening: "O Programa", chapterReply: "RSVP", replyLead: "Diga sim ao nosso sim", until: "até dizermos sim" },
  SQ: { scrollCue: "Rrëshqit", chapterDate: "Kur", chapterPlace: "Ku", chapterEvening: "Rrjedha", chapterReply: "RSVP", replyLead: "Thoni po për po-në tonë", until: "deri sa të themi po" },
};

export function getOpalineAuraCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale] ?? COPY.EN;
}
