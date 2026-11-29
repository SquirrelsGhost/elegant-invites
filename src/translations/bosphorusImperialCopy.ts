import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<"EN" | "DE" | "TR", VelvetChampagneCopy> = {
  EN: {
    scrollCue: "Scroll",
    chapterDate: "The Day",
    chapterPlace: "On the Bosphorus",
    chapterEvening: "The Celebration",
    chapterReply: "Your Reply",
    replyLead: "Share this joy with us",
    until: "until we celebrate",
  },
  DE: {
    scrollCue: "Scrollen",
    chapterDate: "Der Tag",
    chapterPlace: "Am Bosporus",
    chapterEvening: "Das Fest",
    chapterReply: "Deine Antwort",
    replyLead: "Teilt diese Freude mit uns",
    until: "bis wir feiern",
  },
  TR: {
    scrollCue: "Kaydır",
    chapterDate: "O Gün",
    chapterPlace: "Boğaz'da",
    chapterEvening: "Kutlama",
    chapterReply: "Yanıtınız",
    replyLead: "Bu mutluluğu bizimle paylaşın",
    until: "kutlamaya kalan",
  },
};

export function getBosphorusImperialCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale as "EN" | "DE" | "TR"] ?? COPY.EN;
}
