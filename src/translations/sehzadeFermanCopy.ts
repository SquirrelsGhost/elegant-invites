import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

export interface SehzadeFermanCopy extends VelvetChampagneCopy {
  /** Small line under the tuğra, in the voice of a decree. */
  decree: string;
}

const COPY: Record<Locale, SehzadeFermanCopy> = {
  EN: { scrollCue: "Unroll", decree: "By joyful decree", chapterDate: "The Appointed Day", chapterPlace: "The Pavilion", chapterEvening: "Order of the Feast", chapterReply: "Your Seal", replyLead: "Set your seal beneath our decree", until: "until the feast begins" },
  DE: { scrollCue: "Entrollen", decree: "Mit freudigem Erlass", chapterDate: "Der bestimmte Tag", chapterPlace: "Der Pavillon", chapterEvening: "Ablauf des Festes", chapterReply: "Euer Siegel", replyLead: "Setzt euer Siegel unter unseren Erlass", until: "bis das Fest beginnt" },
  TR: { scrollCue: "Tomarı aç", decree: "Sevinçle ferman olunur ki", chapterDate: "Tayin Olunan Gün", chapterPlace: "Köşk", chapterEvening: "Şölenin Tertibi", chapterReply: "Mührünüz", replyLead: "Fermanımızın altına mührünüzü basın", until: "şölene kalan" },
  AR: { scrollCue: "افتح اللفافة", decree: "بمرسومٍ يفيض بالفرح", chapterDate: "اليوم الميمون", chapterPlace: "القصر", chapterEvening: "مراسم الوليمة", chapterReply: "ختمكم الكريم", replyLead: "ضعوا ختمكم أسفل فرماننا", until: "حتى تبدأ الاحتفالات" },
  FR: { scrollCue: "Dérouler", decree: "Par joyeux décret", chapterDate: "Le Jour Désigné", chapterPlace: "Le Pavillon", chapterEvening: "Ordre du Festin", chapterReply: "Votre Sceau", replyLead: "Apposez votre sceau sous notre décret", until: "avant le début du festin" },
  ES: { scrollCue: "Desenrollar", decree: "Por alegre decreto", chapterDate: "El Día Señalado", chapterPlace: "El Pabellón", chapterEvening: "Orden del Banquete", chapterReply: "Vuestro Sello", replyLead: "Estampa tu sello bajo nuestro decreto", until: "hasta el gran banquete" },
  IT: { scrollCue: "Srotola", decree: "Con lieto decreto", chapterDate: "Il Giorno Stabilito", chapterPlace: "Il Padiglione", chapterEvening: "Ordine del Convito", chapterReply: "Il Vostro Sigillo", replyLead: "Apponete il sigillo sotto il nostro decreto", until: "all'inizio della festa" },
  NL: { scrollCue: "Ontrol", decree: "Bij vreugdevol decreet", chapterDate: "De Bestemde Dag", chapterPlace: "Het Paviljoen", chapterEvening: "Verloop van het Feest", chapterReply: "Jullie Zegel", replyLead: "Zet jullie zegel onder ons decreet", until: "tot het feest begint" },
  RU: { scrollCue: "Развернуть", decree: "Радостным указом", chapterDate: "Назначенный День", chapterPlace: "Павильон", chapterEvening: "Порядок Пира", chapterReply: "Ваша Печать", replyLead: "Скрепите печатью наш указ", until: "до начала пира" },
  PL: { scrollCue: "Rozwiń", decree: "Radosnym dekretem", chapterDate: "Wyznaczony Dzień", chapterPlace: "Pawilon", chapterEvening: "Porządek Uczty", chapterReply: "Wasza Pieczęć", replyLead: "Złóżcie pieczęć pod naszym dekretem", until: "do rozpoczęcia uczty" },
  PT: { scrollCue: "Desenrolar", decree: "Por alegre decreto", chapterDate: "O Dia Designado", chapterPlace: "O Pavilhão", chapterEvening: "Ordem do Banquete", chapterReply: "O Seu Selo", replyLead: "Deixe o seu selo sob o nosso decreto", until: "até ao início do banquete" },
  SQ: { scrollCue: "Hap rrotullën", decree: "Me dekret të gëzueshëm", chapterDate: "Dita e Caktuar", chapterPlace: "Pavijoni", chapterEvening: "Rendi i Gostisë", chapterReply: "Vula Juaj", replyLead: "Vendosni vulën tuaj nën fermanin tonë", until: "deri në fillimin e gostisë" },
};

export function getSehzadeFermanCopy(locale: Locale): SehzadeFermanCopy {
  return COPY[locale] ?? COPY.EN;
}
