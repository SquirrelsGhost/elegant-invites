import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<"EN" | "DE" | "TR", VelvetChampagneCopy> = {
  EN: {
    scrollCue: "Scroll",
    chapterDate: "Save the Date",
    chapterPlace: "The Château",
    chapterEvening: "The Day",
    chapterReply: "Reply Card",
    replyLead: "Kindly reply, we would love to have you there",
    until: "until we say yes",
  },
  DE: {
    scrollCue: "Scrollen",
    chapterDate: "Merkt euch den Tag",
    chapterPlace: "Das Schloss",
    chapterEvening: "Der Tag",
    chapterReply: "Antwortkarte",
    replyLead: "Wir freuen uns auf eure Antwort",
    until: "bis wir Ja sagen",
  },
  TR: {
    scrollCue: "Kaydır",
    chapterDate: "Tarihi Not Edin",
    chapterPlace: "Şato",
    chapterEvening: "Gün",
    chapterReply: "Yanıt Kartı",
    replyLead: "Yanıtınızı bekliyoruz, sizi aramızda görmek isteriz",
    until: "evet diyene kadar",
  },
};

export function getPeonyAquarelleCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale as "EN" | "DE" | "TR"] ?? COPY.EN;
}
