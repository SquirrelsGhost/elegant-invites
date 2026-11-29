import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<"EN" | "DE" | "TR", VelvetChampagneCopy> = {
  EN: {
    scrollCue: "Scroll",
    chapterDate: "The Night",
    chapterPlace: "Above the City",
    chapterEvening: "The Evening",
    chapterReply: "Your Reply",
    replyLead: "Celebrate this night with us",
    until: "until the toast",
  },
  DE: {
    scrollCue: "Scrollen",
    chapterDate: "Die Nacht",
    chapterPlace: "Über der Stadt",
    chapterEvening: "Der Abend",
    chapterReply: "Eure Antwort",
    replyLead: "Feiert diese Nacht mit uns",
    until: "bis wir anstoßen",
  },
  TR: {
    scrollCue: "Kaydır",
    chapterDate: "O Gece",
    chapterPlace: "Şehrin Üstünde",
    chapterEvening: "Akşam",
    chapterReply: "Yanıtınız",
    replyLead: "Bu geceyi bizimle kutlayın",
    until: "kutlamaya kalan",
  },
};

export function getObsidianGoldCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale as "EN" | "DE" | "TR"] ?? COPY.EN;
}
