import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<Locale, VelvetChampagneCopy> = {
  EN: { scrollCue: "Scroll", chapterDate: "The Night", chapterPlace: "The Palace Court", chapterEvening: "By Lantern Light", chapterReply: "Your Reply", replyLead: "Step into the moonlit court with us", until: "until the lanterns are lit" },
  DE: { scrollCue: "Scrollen", chapterDate: "Die Nacht", chapterPlace: "Der Palasthof", chapterEvening: "Im Laternenlicht", chapterReply: "Eure Antwort", replyLead: "Tretet mit uns in den Hof im Mondlicht", until: "bis die Laternen leuchten" },
  TR: { scrollCue: "Kaydır", chapterDate: "Gece", chapterPlace: "Saray Avlusu", chapterEvening: "Fener Işığında", chapterReply: "Yanıtınız", replyLead: "Ay ışığındaki avluda bize katılın", until: "fenerler yanana kadar" },
  AR: { scrollCue: "مرّر للأسفل", chapterDate: "الليلة", chapterPlace: "فناء القصر", chapterEvening: "على ضوء الفوانيس", chapterReply: "ردكم الكريم", replyLead: "ادخلوا معنا إلى الفناء المضاء بالقمر", until: "حتى تُضاء الفوانيس" },
  FR: { scrollCue: "Défiler", chapterDate: "La Nuit", chapterPlace: "La Cour du Palais", chapterEvening: "À la Lueur des Lanternes", chapterReply: "Votre Réponse", replyLead: "Entrez avec nous dans la cour au clair de lune", until: "jusqu'à l'illumination des lanternes" },
  ES: { scrollCue: "Deslizar", chapterDate: "La Noche", chapterPlace: "El Patio del Palacio", chapterEvening: "A la Luz de los Faroles", chapterReply: "Tu Respuesta", replyLead: "Adéntrate con nosotros en el patio lunar", until: "hasta encender los faroles" },
  IT: { scrollCue: "Scorri", chapterDate: "La Notte", chapterPlace: "La Corte del Palazzo", chapterEvening: "A Lume di Lanterna", chapterReply: "La Tua Risposta", replyLead: "Entra con noi nella corte al chiaro di luna", until: "all'accendersi delle lanterne" },
  NL: { scrollCue: "Scroll", chapterDate: "De Nacht", chapterPlace: "Het Paleishof", chapterEvening: "Bij Lantaarnlicht", chapterReply: "Jullie Reactie", replyLead: "Betreed met ons het maanverlichte hof", until: "tot de lantaarns branden" },
  RU: { scrollCue: "Листайте", chapterDate: "Эта Ночь", chapterPlace: "Дворцовый Дворик", chapterEvening: "В Свете Фонарей", chapterReply: "Ваш Ответ", replyLead: "Шагните с нами в лунный дворик", until: "пока не зажгутся фонари" },
  PL: { scrollCue: "Przewiń", chapterDate: "Ta Noc", chapterPlace: "Dziedziniec Pałacu", chapterEvening: "W Blasku Lampionów", chapterReply: "Wasza Odpowiedź", replyLead: "Wejdźcie z nami na księżycowy dziedziniec", until: "nim zapłoną lampiony" },
  PT: { scrollCue: "Deslizar", chapterDate: "A Noite", chapterPlace: "O Pátio do Palácio", chapterEvening: "À Luz das Lanternas", chapterReply: "A Sua Resposta", replyLead: "Entre connosco no pátio ao luar", until: "até as lanternas se acenderem" },
  SQ: { scrollCue: "Rrëshqit", chapterDate: "Nata", chapterPlace: "Oborri i Pallatit", chapterEvening: "Nën Dritën e Fenerëve", chapterReply: "Përgjigjja Juaj", replyLead: "Hyni me ne në oborrin nën hënë", until: "deri sa të ndizen fenerët" },
};

export function getAlhambraSapphireCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale] ?? COPY.EN;
}
