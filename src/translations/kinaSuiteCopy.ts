import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

export type KinaSuiteTheme = "bohca" | "gul" | "henna";

const BASE: Record<Locale, Omit<VelvetChampagneCopy, "replyLead" | "until">> = {
  EN: { scrollCue: "Scroll", chapterDate: "The Henna Night", chapterPlace: "The Place", chapterEvening: "The Evening", chapterReply: "Your Reply" },
  DE: { scrollCue: "Scrollen", chapterDate: "Die Henna-Nacht", chapterPlace: "Der Ort", chapterEvening: "Der Abend", chapterReply: "Deine Antwort" },
  TR: { scrollCue: "Kaydır", chapterDate: "Kına Gecesi", chapterPlace: "Mekân", chapterEvening: "Gecenin Akışı", chapterReply: "Yanıtınız" },
  AR: { scrollCue: "مرّر للأسفل", chapterDate: "ليلة الحناء", chapterPlace: "المكان", chapterEvening: "برنامج الأمسية", chapterReply: "ردكم الكريم" },
  FR: { scrollCue: "Défiler", chapterDate: "La Nuit du Henné", chapterPlace: "Le Lieu", chapterEvening: "La Soirée", chapterReply: "Votre Réponse" },
  ES: { scrollCue: "Deslizar", chapterDate: "La Noche de Henna", chapterPlace: "El Lugar", chapterEvening: "La Velada", chapterReply: "Tu Respuesta" },
  IT: { scrollCue: "Scorri", chapterDate: "La Notte dell'Henné", chapterPlace: "Il Luogo", chapterEvening: "La Serata", chapterReply: "La Tua Risposta" },
  NL: { scrollCue: "Scroll", chapterDate: "De Hennanacht", chapterPlace: "De Locatie", chapterEvening: "De Avond", chapterReply: "Jullie Reactie" },
  RU: { scrollCue: "Листайте", chapterDate: "Ночь Хны", chapterPlace: "Место", chapterEvening: "Вечер", chapterReply: "Ваш Ответ" },
  PL: { scrollCue: "Przewiń", chapterDate: "Noc Henny", chapterPlace: "Miejsce", chapterEvening: "Wieczór", chapterReply: "Wasza Odpowiedź" },
  PT: { scrollCue: "Deslizar", chapterDate: "A Noite de Henna", chapterPlace: "O Lugar", chapterEvening: "A Noite", chapterReply: "A Sua Resposta" },
  SQ: { scrollCue: "Rrëshqit", chapterDate: "Nata e Kënajes", chapterPlace: "Vendi", chapterEvening: "Mbrëmja", chapterReply: "Përgjigjja Juaj" },
};

const VOICE: Record<KinaSuiteTheme, Record<Locale, Pick<VelvetChampagneCopy, "replyLead" | "until">>> = {
  bohca: {
    EN: { replyLead: "Unfold the evening with us", until: "until the bohça is opened" },
    DE: { replyLead: "Entfalte den Abend mit uns", until: "bis sich die Bohça öffnet" },
    TR: { replyLead: "Bohçamızı birlikte açalım", until: "bohça açılana dek" },
    AR: { replyLead: "افتحوا هذه الأمسية معنا", until: "حتى تُفتح البقجة" },
    FR: { replyLead: "Déployez la soirée avec nous", until: "avant l'ouverture de la bohça" },
    ES: { replyLead: "Despliega la velada con nosotros", until: "hasta abrir la bohça" },
    IT: { replyLead: "Dispiega la serata con noi", until: "fino all'apertura della bohça" },
    NL: { replyLead: "Ontvouw de avond met ons", until: "tot de bohça opengaat" },
    RU: { replyLead: "Раскройте этот вечер с нами", until: "до открытия бохчи" },
    PL: { replyLead: "Rozwińcie ten wieczór z nami", until: "do otwarcia bohçy" },
    PT: { replyLead: "Desdobre esta noite connosco", until: "até abrir a bohça" },
    SQ: { replyLead: "Shpalosni mbrëmjen me ne", until: "deri sa të hapet bohçja" },
  },
  gul: {
    EN: { replyLead: "Will you join us in the garden?", until: "until the roses bloom" },
    DE: { replyLead: "Kommst du zu uns in den Garten?", until: "bis die Rosen blühen" },
    TR: { replyLead: "Bahçemizde bize katılır mısınız?", until: "güller açana dek" },
    AR: { replyLead: "هل تنضمون إلينا في حديقة الورد؟", until: "حتى تتفتح الورود" },
    FR: { replyLead: "Nous rejoindrez-vous au jardin ?", until: "jusqu'à la floraison des roses" },
    ES: { replyLead: "¿Nos acompañas en el jardín?", until: "hasta que florezcan las rosas" },
    IT: { replyLead: "Ci raggiungerai in giardino?", until: "allo sbocciare delle rose" },
    NL: { replyLead: "Kom je naar onze rozentuin?", until: "tot de rozen bloeien" },
    RU: { replyLead: "Присоединитесь к нам в розовом саду?", until: "пока не расцветут розы" },
    PL: { replyLead: "Dołączycie do nas w ogrodzie?", until: "nim zakwitną róże" },
    PT: { replyLead: "Junta-se a nós no jardim?", until: "até as rosas florescerem" },
    SQ: { replyLead: "A do të bashkoheni me ne në kopsht?", until: "deri sa të çelin trëndafilat" },
  },
  henna: {
    EN: { replyLead: "Say yes under the moon", until: "until the henna is drawn" },
    DE: { replyLead: "Sag Ja unterm Mond", until: "bis das Henna gezeichnet wird" },
    TR: { replyLead: "Ay ışığında bizimle olun", until: "kına yakılana dek" },
    AR: { replyLead: "كونوا معنا تحت ضوء القمر", until: "حتى تُرسم نقوش الحناء" },
    FR: { replyLead: "Dites oui sous la lune", until: "avant le dessin du henné" },
    ES: { replyLead: "Di que sí bajo la luna", until: "hasta trazar la henna" },
    IT: { replyLead: "Di' di sì sotto la luna", until: "al rito dell'henné" },
    NL: { replyLead: "Zeg ja onder de maan", until: "tot de henna wordt gezet" },
    RU: { replyLead: "Скажите «да» под луной", until: "до росписи хной" },
    PL: { replyLead: "Powiedzcie tak pod księżycem", until: "do nakreślenia henny" },
    PT: { replyLead: "Diga sim sob o luar", until: "até desenhar a henna" },
    SQ: { replyLead: "Thoni po nën hënë", until: "deri sa të vizatohet kënaja" },
  },
};

export function getKinaSuiteCopy(theme: KinaSuiteTheme, locale: Locale): VelvetChampagneCopy {
  const base = BASE[locale] ?? BASE.EN;
  const voice = VOICE[theme][locale] ?? VOICE[theme].EN;
  return { ...base, ...voice };
}
