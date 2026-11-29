import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

export interface SoireeNoirCopy extends VelvetChampagneCopy {
  light: string;
  personal: string;
  admit: string;
  peek: string;
}

const COPY: Record<"EN" | "DE" | "TR", SoireeNoirCopy> = {
  EN: {
    scrollCue: "Scroll",
    chapterDate: "Your Admission",
    chapterPlace: "Behind Closed Doors",
    chapterEvening: "The Evening",
    chapterReply: "The Guest List",
    replyLead: "Take your seat at our table",
    until: "until the doors open",
    light: "Light the candle",
    personal: "Strictly personal",
    admit: "Admits one",
    peek: "A look inside",
  },
  DE: {
    scrollCue: "Scrollen",
    chapterDate: "Ihr Einlass",
    chapterPlace: "Hinter verschlossenen Türen",
    chapterEvening: "Der Abend",
    chapterReply: "Die Gästeliste",
    replyLead: "Nehmen Sie Platz an unserer Tafel",
    until: "bis sich die Türen öffnen",
    light: "Kerze anzünden",
    personal: "Streng persönlich",
    admit: "Persönlicher Einlass",
    peek: "Ein Blick hinein",
  },
  TR: {
    scrollCue: "Kaydır",
    chapterDate: "Girişiniz",
    chapterPlace: "Kapalı Kapılar Ardında",
    chapterEvening: "Akşam",
    chapterReply: "Davetli Listesi",
    replyLead: "Sofradaki yerinizi alın",
    until: "kapılar açılana kadar",
    light: "Mumu yakın",
    personal: "Kişiye özeldir",
    admit: "Kişiye özel giriş",
    peek: "İçeriye bir bakış",
  },
};

export function getSoireeNoirCopy(locale: Locale): SoireeNoirCopy {
  return COPY[locale as "EN" | "DE" | "TR"] ?? COPY.EN;
}
