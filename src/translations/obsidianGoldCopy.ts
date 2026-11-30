import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<Locale, VelvetChampagneCopy> = {
  EN: { scrollCue: "Scroll", chapterDate: "The Night", chapterPlace: "Above the City", chapterEvening: "The Evening", chapterReply: "Your Reply", replyLead: "Celebrate this night with us", until: "until the toast" },
  DE: { scrollCue: "Scrollen", chapterDate: "Die Nacht", chapterPlace: "Über der Stadt", chapterEvening: "Der Abend", chapterReply: "Eure Antwort", replyLead: "Feiert diese Nacht mit uns", until: "bis wir anstoßen" },
  TR: { scrollCue: "Kaydır", chapterDate: "O Gece", chapterPlace: "Şehrin Üstünde", chapterEvening: "Akşam", chapterReply: "Yanıtınız", replyLead: "Bu geceyi bizimle kutlayın", until: "kutlamaya kalan" },
  AR: { scrollCue: "مرّر للأسفل", chapterDate: "الليلة", chapterPlace: "فوق أضواء المدينة", chapterEvening: "الأمسية", chapterReply: "ردكم الكريم", replyLead: "احتفلوا بهذه الليلة معنا", until: "حتى ساعة الاحتفال" },
  FR: { scrollCue: "Défiler", chapterDate: "La Nuit", chapterPlace: "Au-dessus de la Ville", chapterEvening: "La Soirée", chapterReply: "Votre Réponse", replyLead: "Célébrez cette nuit avec nous", until: "jusqu'au toast" },
  ES: { scrollCue: "Deslizar", chapterDate: "La Noche", chapterPlace: "Sobre la Ciudad", chapterEvening: "La Velada", chapterReply: "Tu Respuesta", replyLead: "Celebra esta noche con nosotros", until: "hasta el brindis" },
  IT: { scrollCue: "Scorri", chapterDate: "La Notte", chapterPlace: "Sopra la Città", chapterEvening: "La Serata", chapterReply: "La Tua Risposta", replyLead: "Festeggia questa notte con noi", until: "fino al brindisi" },
  NL: { scrollCue: "Scroll", chapterDate: "De Nacht", chapterPlace: "Boven de Stad", chapterEvening: "De Avond", chapterReply: "Jullie Reactie", replyLead: "Vier deze nacht met ons", until: "tot het toastmoment" },
  RU: { scrollCue: "Листайте", chapterDate: "Эта Ночь", chapterPlace: "Над Городом", chapterEvening: "Вечер", chapterReply: "Ваш Ответ", replyLead: "Разделите эту ночь с нами", until: "до первого тоста" },
  PL: { scrollCue: "Przewiń", chapterDate: "Ta Noc", chapterPlace: "Ponad Miastem", chapterEvening: "Wieczór", chapterReply: "Wasza Odpowiedź", replyLead: "Świętujcie tę noc z nami", until: "do toastu" },
  PT: { scrollCue: "Deslizar", chapterDate: "A Noite", chapterPlace: "Sobre a Cidade", chapterEvening: "O Serão", chapterReply: "A Sua Resposta", replyLead: "Celebre esta noite connosco", until: "até ao brinde" },
  SQ: { scrollCue: "Rrëshqit", chapterDate: "Nata", chapterPlace: "Mbi Qytet", chapterEvening: "Mbrëmja", chapterReply: "Përgjigjja Juaj", replyLead: "Festoni këtë natë me ne", until: "deri në dolli" },
};

export function getObsidianGoldCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale] ?? COPY.EN;
}
