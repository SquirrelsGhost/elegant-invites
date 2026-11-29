import type { Locale } from "@/lib/localeCatalog";

export interface VelvetChampagneCopy {
  scrollCue: string;
  chapterDate: string;
  chapterPlace: string;
  chapterEvening: string;
  chapterReply: string;
  replyLead: string;
  until: string;
}

const COPY: Record<"EN" | "DE" | "TR", VelvetChampagneCopy> = {
  EN: {
    scrollCue: "Scroll",
    chapterDate: "The Day",
    chapterPlace: "The Place",
    chapterEvening: "The Evening",
    chapterReply: "Your Reply",
    replyLead: "Raise a glass with us",
    until: "until we celebrate",
  },
  DE: {
    scrollCue: "Scrollen",
    chapterDate: "Der Tag",
    chapterPlace: "Der Ort",
    chapterEvening: "Der Abend",
    chapterReply: "Deine Antwort",
    replyLead: "Stoß mit uns an",
    until: "bis wir feiern",
  },
  TR: {
    scrollCue: "Kaydır",
    chapterDate: "O Gün",
    chapterPlace: "Mekân",
    chapterEvening: "Akşam",
    chapterReply: "Yanıtınız",
    replyLead: "Bizimle kadeh kaldırın",
    until: "kutlamaya kalan",
  },
};

export function getVelvetChampagneCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale as "EN" | "DE" | "TR"] ?? COPY.EN;
}
