import type { Locale } from "@/lib/localeCatalog";
import type { IMetaCopy } from "@/translations/ITranslation";

const WITHDRAWAL_META: Record<Locale, IMetaCopy> = {
  EN: {
    title: "Right of Withdrawal — Elegant Invites",
    description: "Statutory EU consumer 14-day right of withdrawal and Sec. 356(5) BGB instant digital activation notice for Elegant Invites by PYCIE Studio.",
    tags: ["right of withdrawal", "cancellation policy", "pycie studio"],
    url: "/withdrawal",
  },
  DE: {
    title: "Widerrufsbelehrung — Elegant Invites",
    description: "Gesetzliche Widerrufsbelehrung, Muster-Widerrufsformular und Hinweis zum Erlöschen nach § 356 Abs. 5 BGB für Elegant Invites (PYCIE Studio).",
    tags: ["widerrufsbelehrung", "widerruf", "pycie studio"],
    url: "/withdrawal",
  },
  TR: {
    title: "Cayma Hakkı — Elegant Invites",
    description: "AB ve Alman tüketici hukuku kapsamında 14 günlük cayma hakkı ve dijital lisans istisnaları (PYCIE Studio).",
    tags: ["cayma hakkı", "iptal politikası"],
    url: "/withdrawal",
  },
  AR: {
    title: "حق الانسحاب — Elegant Invites",
    description: "إشعار حق الانسحاب للمستهلكين في الاتحاد الأوروبي وقواعد التفعيل الرقمي الفوري.",
    tags: ["حق الانسحاب", "الإلغاء"],
    url: "/withdrawal",
  },
  FR: {
    title: "Droit de rétractation — Elegant Invites",
    description: "Information légale UE sur le droit de rétractation de 14 jours et l'activation numérique immédiate.",
    tags: ["rétractation", "cgv"],
    url: "/withdrawal",
  },
  ES: {
    title: "Derecho de desistimiento — Elegant Invites",
    description: "Información legal de la UE sobre desistimiento en 14 días y activación digital inmediata.",
    tags: ["desistimiento"],
    url: "/withdrawal",
  },
  IT: {
    title: "Diritto di recesso — Elegant Invites",
    description: "Informativa UE sul diritto di recesso entro 14 giorni e attivazione digitale immediata.",
    tags: ["recesso"],
    url: "/withdrawal",
  },
  NL: {
    title: "Herroepingsrecht — Elegant Invites",
    description: "Wettelijke EU-informatie over 14 dagen herroepingsrecht en directe digitale levering.",
    tags: ["herroepingsrecht"],
    url: "/withdrawal",
  },
  RU: {
    title: "Право на отказ — Elegant Invites",
    description: "Информация ЕС о 14-дневном праве на отказ и немедленной цифровой активации.",
    tags: ["право на отказ"],
    url: "/withdrawal",
  },
  PL: {
    title: "Prawo odstąpienia — Elegant Invites",
    description: "Informacja UE o 14-dniowym prawie odstąpienia i natychmiastowej aktywacji cyfrowej.",
    tags: ["odstąpienie"],
    url: "/withdrawal",
  },
  PT: {
    title: "Direito de livre resolução — Elegant Invites",
    description: "Informação legal da UE sobre livre resolução em 14 dias e ativação digital imediata.",
    tags: ["livre resolução"],
    url: "/withdrawal",
  },
  SQ: {
    title: "E drejta e tërheqjes — Elegant Invites",
    description: "Informacion ligjor i BE-së për tërheqjen 14-ditore dhe aktivizimin e menjëhershëm digjital.",
    tags: ["tërheqja"],
    url: "/withdrawal",
  },
};

export function getWithdrawalMetaCopy(locale: Locale): IMetaCopy {
  return WITHDRAWAL_META[locale] ?? WITHDRAWAL_META.EN;
}
