import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<"EN" | "DE" | "TR", VelvetChampagneCopy> = {
  EN: {
    scrollCue: "Scroll",
    chapterDate: "The Day",
    chapterPlace: "Above the Sea",
    chapterEvening: "Into the Evening",
    chapterReply: "Your Reply",
    replyLead: "Will you join us under the lemon trees?",
    until: "until we say I do",
  },
  DE: {
    scrollCue: "Scrollen",
    chapterDate: "Der Tag",
    chapterPlace: "Über dem Meer",
    chapterEvening: "In den Abend",
    chapterReply: "Eure Antwort",
    replyLead: "Feiert ihr mit uns unter den Zitronenbäumen?",
    until: "bis wir Ja sagen",
  },
  TR: {
    scrollCue: "Kaydır",
    chapterDate: "O Gün",
    chapterPlace: "Denizin Üstünde",
    chapterEvening: "Akşama Doğru",
    chapterReply: "Yanıtınız",
    replyLead: "Limon ağaçlarının altında bize katılır mısınız?",
    until: "evet dememize kalan",
  },
};

export function getAmalfiBotanicalCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale as "EN" | "DE" | "TR"] ?? COPY.EN;
}
