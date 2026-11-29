import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

export type KinaSuiteTheme = "bohca" | "gul" | "henna";

type Lang = "EN" | "DE" | "TR";

const BASE: Record<Lang, Omit<VelvetChampagneCopy, "replyLead" | "until">> = {
  EN: { scrollCue: "Scroll", chapterDate: "The Henna Night", chapterPlace: "The Place", chapterEvening: "The Evening", chapterReply: "Your Reply" },
  DE: { scrollCue: "Scrollen", chapterDate: "Die Henna-Nacht", chapterPlace: "Der Ort", chapterEvening: "Der Abend", chapterReply: "Deine Antwort" },
  TR: { scrollCue: "Kaydır", chapterDate: "Kına Gecesi", chapterPlace: "Mekân", chapterEvening: "Gecenin Akışı", chapterReply: "Yanıtınız" },
};

const VOICE: Record<KinaSuiteTheme, Record<Lang, Pick<VelvetChampagneCopy, "replyLead" | "until">>> = {
  bohca: {
    EN: { replyLead: "Unfold the evening with us", until: "until the bohça is opened" },
    DE: { replyLead: "Entfalte den Abend mit uns", until: "bis sich die Bohça öffnet" },
    TR: { replyLead: "Bohçamızı birlikte açalım", until: "bohça açılana dek" },
  },
  gul: {
    EN: { replyLead: "Will you join us in the garden?", until: "until the roses bloom" },
    DE: { replyLead: "Kommst du zu uns in den Garten?", until: "bis die Rosen blühen" },
    TR: { replyLead: "Bahçemizde bize katılır mısınız?", until: "güller açana dek" },
  },
  henna: {
    EN: { replyLead: "Say yes under the moon", until: "until the henna is drawn" },
    DE: { replyLead: "Sag Ja unterm Mond", until: "bis das Henna gezeichnet wird" },
    TR: { replyLead: "Ay ışığında bizimle olun", until: "kına yakılana dek" },
  },
};

export function getKinaSuiteCopy(theme: KinaSuiteTheme, locale: Locale): VelvetChampagneCopy {
  const lang: Lang = locale === "DE" || locale === "TR" ? locale : "EN";
  return { ...BASE[lang], ...VOICE[theme][lang] };
}
