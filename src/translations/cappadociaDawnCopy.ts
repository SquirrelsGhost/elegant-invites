import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<"EN" | "DE" | "TR", VelvetChampagneCopy> = {
  EN: {
    scrollCue: "Float on",
    chapterDate: "Lift-off",
    chapterPlace: "The Valley",
    chapterEvening: "Flight Plan",
    chapterReply: "Your Reply",
    replyLead: "Come aboard and celebrate with us",
    until: "until we take off",
  },
  DE: {
    scrollCue: "Weiterschweben",
    chapterDate: "Der Start",
    chapterPlace: "Das Tal",
    chapterEvening: "Der Flugplan",
    chapterReply: "Eure Antwort",
    replyLead: "Steigt ein und feiert mit uns",
    until: "bis wir abheben",
  },
  TR: {
    scrollCue: "Süzülmeye devam",
    chapterDate: "Kalkış",
    chapterPlace: "Vadi",
    chapterEvening: "Uçuş Planı",
    chapterReply: "Yanıtınız",
    replyLead: "Sepete atlayın, birlikte kutlayalım",
    until: "havalanmamıza kalan",
  },
};

export function getCappadociaDawnCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale as "EN" | "DE" | "TR"] ?? COPY.EN;
}
