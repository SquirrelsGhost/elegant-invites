import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<Locale, VelvetChampagneCopy> = {
  EN: { scrollCue: "Scroll", chapterDate: "The Day", chapterPlace: "Above the Sea", chapterEvening: "Into the Evening", chapterReply: "Your Reply", replyLead: "Will you join us under the lemon trees?", until: "until we say I do" },
  DE: { scrollCue: "Scrollen", chapterDate: "Der Tag", chapterPlace: "Über dem Meer", chapterEvening: "In den Abend", chapterReply: "Eure Antwort", replyLead: "Feiert ihr mit uns unter den Zitronenbäumen?", until: "bis wir Ja sagen" },
  TR: { scrollCue: "Kaydır", chapterDate: "O Gün", chapterPlace: "Denizin Üstünde", chapterEvening: "Akşama Doğru", chapterReply: "Yanıtınız", replyLead: "Limon ağaçlarının altında bize katılır mısınız?", until: "evet dememize kalan" },
  AR: { scrollCue: "مرّر للأسفل", chapterDate: "اليوم", chapterPlace: "فوق أمواج البحر", chapterEvening: "نحو المساء", chapterReply: "ردكم الكريم", replyLead: "هل تنضمون إلينا تحت أشجار الليمون؟", until: "حتى نقول نعم" },
  FR: { scrollCue: "Défiler", chapterDate: "Le Jour", chapterPlace: "Au-dessus de la Mer", chapterEvening: "Vers le Soir", chapterReply: "Votre Réponse", replyLead: "Nous rejoindrez-vous sous les citronniers ?", until: "jusqu'au oui" },
  ES: { scrollCue: "Deslizar", chapterDate: "El Día", chapterPlace: "Sobre el Mar", chapterEvening: "Hacia el Atardecer", chapterReply: "Tu Respuesta", replyLead: "¿Nos acompañas bajo los limoneros?", until: "hasta dar el sí" },
  IT: { scrollCue: "Scorri", chapterDate: "Il Giorno", chapterPlace: "Sul Mare", chapterEvening: "Verso Sera", chapterReply: "La Tua Risposta", replyLead: "Brinderete con noi sotto i limoni?", until: "al nostro sì" },
  NL: { scrollCue: "Scroll", chapterDate: "De Dag", chapterPlace: "Boven de Zee", chapterEvening: "De Avond In", chapterReply: "Jullie Reactie", replyLead: "Vieren jullie mee onder de citroenbomen?", until: "tot ons jawoord" },
  RU: { scrollCue: "Листайте", chapterDate: "Этот День", chapterPlace: "Над Морем", chapterEvening: "К Вечеру", chapterReply: "Ваш Ответ", replyLead: "Присоединитесь к нам под лимонными деревьями?", until: "до нашего «да»" },
  PL: { scrollCue: "Przewiń", chapterDate: "Ten Dzień", chapterPlace: "Nad Morzem", chapterEvening: "Ku Wieczorowi", chapterReply: "Wasza Odpowiedź", replyLead: "Dołączycie do nas pod drzewami cytrynowymi?", until: "nim powiemy tak" },
  PT: { scrollCue: "Deslizar", chapterDate: "O Dia", chapterPlace: "Sobre o Mar", chapterEvening: "Ao Entardecer", chapterReply: "A Sua Resposta", replyLead: "Junta-se a nós sob os limoeiros?", until: "até dizermos sim" },
  SQ: { scrollCue: "Rrëshqit", chapterDate: "Dita", chapterPlace: "Mbi Det", chapterEvening: "Drejt Mbrëmjes", chapterReply: "Përgjigjja Juaj", replyLead: "A do të festoni me ne nën pemët e limonit?", until: "deri sa të themi po" },
};

export function getAmalfiBotanicalCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale] ?? COPY.EN;
}
