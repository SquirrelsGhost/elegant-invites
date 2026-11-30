import type { Locale } from "@/lib/localeCatalog";
import type { VelvetChampagneCopy } from "@/translations/velvetChampagneCopy";

export interface SoireeNoirCopy extends VelvetChampagneCopy {
  light: string;
  personal: string;
  admit: string;
  peek: string;
}

const COPY: Record<Locale, SoireeNoirCopy> = {
  EN: { scrollCue: "Scroll", chapterDate: "Your Admission", chapterPlace: "Behind Closed Doors", chapterEvening: "The Evening", chapterReply: "The Guest List", replyLead: "Take your seat at our table", until: "until the doors open", light: "Light the candle", personal: "Strictly personal", admit: "Admits one", peek: "A look inside" },
  DE: { scrollCue: "Scrollen", chapterDate: "Ihr Einlass", chapterPlace: "Hinter verschlossenen Türen", chapterEvening: "Der Abend", chapterReply: "Die Gästeliste", replyLead: "Nehmen Sie Platz an unserer Tafel", until: "bis sich die Türen öffnen", light: "Kerze anzünden", personal: "Streng persönlich", admit: "Persönlicher Einlass", peek: "Ein Blick hinein" },
  TR: { scrollCue: "Kaydır", chapterDate: "Girişiniz", chapterPlace: "Kapalı Kapılar Ardında", chapterEvening: "Akşam", chapterReply: "Davetli Listesi", replyLead: "Sofradaki yerinizi alın", until: "kapılar açılana kadar", light: "Mumu yakın", personal: "Kişiye özeldir", admit: "Kişiye özel giriş", peek: "İçeriye bir bakış" },
  AR: { scrollCue: "مرّر للأسفل", chapterDate: "بطاقة الدخول", chapterPlace: "خلف الأبواب المغلقة", chapterEvening: "الأمسية", chapterReply: "قائمة الضيوف", replyLead: "تفضلوا بأخذ مقعدكم على مائدتنا", until: "حتى تُفتح الأبواب", light: "أشعل الشمعة", personal: "دعوة شخصية حصراً", admit: "دخول شخصي", peek: "نظرة إلى الداخل" },
  FR: { scrollCue: "Défiler", chapterDate: "Votre Entrée", chapterPlace: "À Huis Clos", chapterEvening: "La Soirée", chapterReply: "La Liste d'Invités", replyLead: "Prenez place à notre table", until: "jusqu'à l'ouverture des portes", light: "Allumer la bougie", personal: "Strictement personnel", admit: "Valable pour une personne", peek: "Un regard à l'intérieur" },
  ES: { scrollCue: "Deslizar", chapterDate: "Tu Acceso", chapterPlace: "A Puerta Cerrada", chapterEvening: "La Velada", chapterReply: "Lista de Invitados", replyLead: "Ocupa tu lugar en nuestra mesa", until: "hasta que abran las puertas", light: "Encender la vela", personal: "Estrictamente personal", admit: "Pase personal", peek: "Un vistazo al interior" },
  IT: { scrollCue: "Scorri", chapterDate: "Il Suo Invito", chapterPlace: "A Porte Chiuse", chapterEvening: "La Serata", chapterReply: "Lista Ospiti", replyLead: "Prenda posto alla nostra tavola", until: "all'apertura delle porte", light: "Accendi la candela", personal: "Strettamente personale", admit: "Ingresso personale", peek: "Uno sguardo dentro" },
  NL: { scrollCue: "Scroll", chapterDate: "Uw Toegang", chapterPlace: "Achter Gesloten Deuren", chapterEvening: "De Avond", chapterReply: "De Gastenlijst", replyLead: "Neem plaats aan onze tafel", until: "tot de deuren openen", light: "Steek de kaars aan", personal: "Strikt persoonlijk", admit: "Persoonlijke toegang", peek: "Een blik naar binnen" },
  RU: { scrollCue: "Листайте", chapterDate: "Ваш Пригласительный", chapterPlace: "За Закрытыми Дверьми", chapterEvening: "Вечер", chapterReply: "Список Гостей", replyLead: "Займите своё место за нашим столом", until: "до открытия дверей", light: "Зажечь свечу", personal: "Строго персонально", admit: "Персональный вход", peek: "Заглянуть внутрь" },
  PL: { scrollCue: "Przewiń", chapterDate: "Twoje Zaproszenie", chapterPlace: "Za Zamkniętymi Drzwiami", chapterEvening: "Wieczór", chapterReply: "Lista Gości", replyLead: "Zajmij miejsce przy naszym stole", until: "do otwarcia drzwi", light: "Zapal świecę", personal: "Ściśle osobiste", admit: "Wstęp imienny", peek: "Spojrzenie do środka" },
  PT: { scrollCue: "Deslizar", chapterDate: "A Sua Entrada", chapterPlace: "À Porta Fechada", chapterEvening: "A Noite", chapterReply: "Lista de Convidados", replyLead: "Sente-se à nossa mesa", until: "até as portas abrirem", light: "Acender a vela", personal: "Estritamente pessoal", admit: "Entrada pessoal", peek: "Um olhar lá dentro" },
  SQ: { scrollCue: "Rrëshqit", chapterDate: "Hyrja Juaj", chapterPlace: "Pas Dyerve të Mbyllura", chapterEvening: "Mbrëmja", chapterReply: "Lista e të Ftuarve", replyLead: "Zini vendin tuaj në tryezën tonë", until: "deri sa të hapen dyert", light: "Ndiz qirinë", personal: "Strikte personale", admit: "Hyrje personale", peek: "Një vështrim brenda" },
};

export function getSoireeNoirCopy(locale: Locale): SoireeNoirCopy {
  return COPY[locale] ?? COPY.EN;
}
