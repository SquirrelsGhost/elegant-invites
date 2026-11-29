import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<"EN" | "DE" | "TR", VelvetChampagneCopy> = {
  EN: {
    scrollCue: "Scroll",
    chapterDate: "The Night",
    chapterPlace: "The Palace Court",
    chapterEvening: "By Lantern Light",
    chapterReply: "Your Reply",
    replyLead: "Step into the moonlit court with us",
    until: "until the lanterns are lit",
  },
  DE: {
    scrollCue: "Scrollen",
    chapterDate: "Die Nacht",
    chapterPlace: "Der Palasthof",
    chapterEvening: "Im Laternenlicht",
    chapterReply: "Eure Antwort",
    replyLead: "Tretet mit uns in den Hof im Mondlicht",
    until: "bis die Laternen leuchten",
  },
  TR: {
    scrollCue: "Kaydır",
    chapterDate: "Gece",
    chapterPlace: "Saray Avlusu",
    chapterEvening: "Fener Işığında",
    chapterReply: "Yanıtınız",
    replyLead: "Ay ışığındaki avluda bize katılın",
    until: "fenerler yanana kadar",
  },
};

export function getAlhambraSapphireCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale as "EN" | "DE" | "TR"] ?? COPY.EN;
}
