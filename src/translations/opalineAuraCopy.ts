import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<"EN" | "DE" | "TR", VelvetChampagneCopy> = {
  EN: {
    scrollCue: "Scroll",
    chapterDate: "When",
    chapterPlace: "Where",
    chapterEvening: "The Flow",
    chapterReply: "RSVP",
    replyLead: "Say yes to our yes",
    until: "until we say yes",
  },
  DE: {
    scrollCue: "Scrollen",
    chapterDate: "Wann",
    chapterPlace: "Wo",
    chapterEvening: "Der Ablauf",
    chapterReply: "Zusage",
    replyLead: "Sagt Ja zu unserem Ja",
    until: "bis wir Ja sagen",
  },
  TR: {
    scrollCue: "Kaydır",
    chapterDate: "Ne Zaman",
    chapterPlace: "Nerede",
    chapterEvening: "Akış",
    chapterReply: "LCV",
    replyLead: "Evetimize siz de evet deyin",
    until: "evet diyene kadar",
  },
};

export function getOpalineAuraCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale as "EN" | "DE" | "TR"] ?? COPY.EN;
}
