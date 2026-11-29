import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<"EN" | "DE" | "TR", VelvetChampagneCopy> = {
  EN: {
    scrollCue: "Scroll",
    chapterDate: "The Henna Night",
    chapterPlace: "The Place",
    chapterEvening: "The Evening",
    chapterReply: "Your Reply",
    replyLead: "Light a candle with us",
    until: "until the henna night",
  },
  DE: {
    scrollCue: "Scrollen",
    chapterDate: "Die Henna-Nacht",
    chapterPlace: "Der Ort",
    chapterEvening: "Der Abend",
    chapterReply: "Deine Antwort",
    replyLead: "Zünde mit uns eine Kerze an",
    until: "bis zur Henna-Nacht",
  },
  TR: {
    scrollCue: "Kaydır",
    chapterDate: "Kına Gecesi",
    chapterPlace: "Mekân",
    chapterEvening: "Gecenin Akışı",
    chapterReply: "Yanıtınız",
    replyLead: "Mumumuzu birlikte yakalım",
    until: "kına yakılana dek",
  },
};

export function getSultanahmetKinaCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale as "EN" | "DE" | "TR"] ?? COPY.EN;
}
