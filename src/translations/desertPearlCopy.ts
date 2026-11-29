import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<"EN" | "DE" | "TR", VelvetChampagneCopy> = {
  EN: {
    scrollCue: "Scroll",
    chapterDate: "The Golden Hour",
    chapterPlace: "The Oasis",
    chapterEvening: "Under the Stars",
    chapterReply: "Your Reply",
    replyLead: "Watch the sun go down with us",
    until: "until the sun sets",
  },
  DE: {
    scrollCue: "Scrollen",
    chapterDate: "Die goldene Stunde",
    chapterPlace: "Die Oase",
    chapterEvening: "Unter den Sternen",
    chapterReply: "Eure Antwort",
    replyLead: "Erlebt den Sonnenuntergang mit uns",
    until: "bis die Sonne untergeht",
  },
  TR: {
    scrollCue: "Kaydır",
    chapterDate: "Altın Saat",
    chapterPlace: "Vaha",
    chapterEvening: "Yıldızların Altında",
    chapterReply: "Yanıtınız",
    replyLead: "Gün batımını bizimle izleyin",
    until: "gün batımına kalan",
  },
};

export function getDesertPearlCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale as "EN" | "DE" | "TR"] ?? COPY.EN;
}
