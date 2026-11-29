import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

export interface SehzadeFermanCopy extends VelvetChampagneCopy {
  /** Small line under the tuğra, in the voice of a decree. */
  decree: string;
}

const COPY: Record<"EN" | "DE" | "TR", SehzadeFermanCopy> = {
  EN: {
    scrollCue: "Unroll",
    decree: "By joyful decree",
    chapterDate: "The Appointed Day",
    chapterPlace: "The Pavilion",
    chapterEvening: "Order of the Feast",
    chapterReply: "Your Seal",
    replyLead: "Set your seal beneath our decree",
    until: "until the feast begins",
  },
  DE: {
    scrollCue: "Entrollen",
    decree: "Mit freudigem Erlass",
    chapterDate: "Der bestimmte Tag",
    chapterPlace: "Der Pavillon",
    chapterEvening: "Ablauf des Festes",
    chapterReply: "Euer Siegel",
    replyLead: "Setzt euer Siegel unter unseren Erlass",
    until: "bis das Fest beginnt",
  },
  TR: {
    scrollCue: "Tomarı aç",
    decree: "Sevinçle ferman olunur ki",
    chapterDate: "Tayin Olunan Gün",
    chapterPlace: "Köşk",
    chapterEvening: "Şölenin Tertibi",
    chapterReply: "Mührünüz",
    replyLead: "Fermanımızın altına mührünüzü basın",
    until: "şölene kalan",
  },
};

export function getSehzadeFermanCopy(locale: Locale): SehzadeFermanCopy {
  return COPY[locale as "EN" | "DE" | "TR"] ?? COPY.EN;
}
