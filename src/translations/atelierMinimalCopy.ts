import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<"EN" | "DE" | "TR", VelvetChampagneCopy> = {
  EN: {
    scrollCue: "Scroll",
    chapterDate: "The Date",
    chapterPlace: "The Place",
    chapterEvening: "The Programme",
    chapterReply: "Your Reply",
    replyLead: "Will you be there?",
    until: "until the opening",
  },
  DE: {
    scrollCue: "Scrollen",
    chapterDate: "Das Datum",
    chapterPlace: "Der Ort",
    chapterEvening: "Das Programm",
    chapterReply: "Eure Antwort",
    replyLead: "Seid ihr dabei?",
    until: "bis zur Eröffnung",
  },
  TR: {
    scrollCue: "Kaydır",
    chapterDate: "Tarih",
    chapterPlace: "Mekân",
    chapterEvening: "Program",
    chapterReply: "Yanıtınız",
    replyLead: "Bizimle olacak mısınız?",
    until: "açılışa kalan",
  },
};

export function getAtelierMinimalCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale as "EN" | "DE" | "TR"] ?? COPY.EN;
}
