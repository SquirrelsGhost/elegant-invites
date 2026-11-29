import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

const COPY: Record<"EN" | "DE" | "TR", VelvetChampagneCopy> = {
  EN: {
    scrollCue: "The play begins",
    chapterDate: "Lantern Night",
    chapterPlace: "The Stage",
    chapterEvening: "Acts of the Evening",
    chapterReply: "Before the Curtain Falls",
    replyLead: "Take your seat at our celebration",
    until: "until the lamp is lit",
  },
  DE: {
    scrollCue: "Das Spiel beginnt",
    chapterDate: "Die Laternennacht",
    chapterPlace: "Die Bühne",
    chapterEvening: "Akte des Abends",
    chapterReply: "Bevor der Vorhang fällt",
    replyLead: "Nehmt Platz bei unserem Fest",
    until: "bis die Lampe brennt",
  },
  TR: {
    scrollCue: "Oyun başlıyor",
    chapterDate: "Fener Gecesi",
    chapterPlace: "Sahne",
    chapterEvening: "Gecenin Perdeleri",
    chapterReply: "Perde Kapanmadan",
    replyLead: "Şenliğimizde yerinizi alın",
    until: "ışığın yanmasına kalan",
  },
};

export function getHayalPerdesiCopy(locale: Locale): VelvetChampagneCopy {
  return COPY[locale as "EN" | "DE" | "TR"] ?? COPY.EN;
}
