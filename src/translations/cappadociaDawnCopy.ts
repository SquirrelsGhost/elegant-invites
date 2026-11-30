import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<Locale, VelvetChampagneCopy> = {
  EN: { scrollCue: "Float on", chapterDate: "Lift-off", chapterPlace: "The Valley", chapterEvening: "Flight Plan", chapterReply: "Your Reply", replyLead: "Come aboard and celebrate with us", until: "until we take off" },
  DE: { scrollCue: "Weiterschweben", chapterDate: "Der Start", chapterPlace: "Das Tal", chapterEvening: "Der Flugplan", chapterReply: "Eure Antwort", replyLead: "Steigt ein und feiert mit uns", until: "bis wir abheben" },
  TR: { scrollCue: "Süzülmeye devam", chapterDate: "Kalkış", chapterPlace: "Vadi", chapterEvening: "Uçuş Planı", chapterReply: "Yanıtınız", replyLead: "Sepete atlayın, birlikte kutlayalım", until: "havalanmamıza kalan" },
  AR: { scrollCue: "حلّق معنا", chapterDate: "لحظة الإقلاع", chapterPlace: "الوادي", chapterEvening: "مسار الرحلة", chapterReply: "ردكم الكريم", replyLead: "انضموا إلينا في هذه الرحلة السعيدة", until: "حتى موعد الإقلاع" },
  FR: { scrollCue: "Envolons-nous", chapterDate: "Le Décollage", chapterPlace: "La Vallée", chapterEvening: "Plan de Vol", chapterReply: "Votre Réponse", replyLead: "Montez à bord pour fêter avec nous", until: "avant le décollage" },
  ES: { scrollCue: "Seguir volando", chapterDate: "El Despegue", chapterPlace: "El Valle", chapterEvening: "Plan de Vuelo", chapterReply: "Tu Respuesta", replyLead: "Sube a bordo y celebra con nosotros", until: "hasta despegar" },
  IT: { scrollCue: "Prendi il volo", chapterDate: "Il Decollo", chapterPlace: "La Valle", chapterEvening: "Piano di Volo", chapterReply: "La Tua Risposta", replyLead: "Sali a bordo e festeggia con noi", until: "al decollo" },
  NL: { scrollCue: "Zweef verder", chapterDate: "De Start", chapterPlace: "De Vallei", chapterEvening: "Vluchtplan", chapterReply: "Jullie Reactie", replyLead: "Stap in en vier met ons mee", until: "tot we opstijgen" },
  RU: { scrollCue: "Выше к облакам", chapterDate: "Взлёт", chapterPlace: "Долина", chapterEvening: "План Полёта", chapterReply: "Ваш Ответ", replyLead: "Поднимайтесь на борт праздновать с нами", until: "до взлёта" },
  PL: { scrollCue: "Leć dalej", chapterDate: "Start", chapterPlace: "Dolina", chapterEvening: "Plan Lotu", chapterReply: "Wasza Odpowiedź", replyLead: "Wsiądźcie na pokład i świętujcie z nami", until: "do startu" },
  PT: { scrollCue: "Continuar a voar", chapterDate: "A Descolagem", chapterPlace: "O Vale", chapterEvening: "Plano de Voo", chapterReply: "A Sua Resposta", replyLead: "Embarque e celebre connosco", until: "até levantarmos voo" },
  SQ: { scrollCue: "Fluturo më tej", chapterDate: "Nisja", chapterPlace: "Lugina", chapterEvening: "Plani i Fluturimit", chapterReply: "Përgjigjja Juaj", replyLead: "Hypni në bord dhe festoni me ne", until: "deri në ngritje" },
};

export function getCappadociaDawnCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale] ?? COPY.EN;
}
