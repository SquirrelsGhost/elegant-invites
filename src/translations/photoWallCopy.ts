import type { Locale } from "@/lib/localeCatalog";

export interface PhotoWallCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  backToInvite: string;
  uploadTitle: string;
  guestNameLabel: string;
  captionLabel: string;
  choosePhotoLabel: string;
  uploadCta: string;
  uploadingLabel: string;
  emptyState: string;
  demoNotice: string;
  upgradeNotice: string;
  openWallCta: string;
  studioTabLabel: string;
  tableQrTitle: string;
  photosCountLabel: string;
  unlimitedLabel: string;
  deletePhotoLabel: string;
  downloadLabel: string;
}

const EN_COPY: PhotoWallCopy = {
  eyebrow: "Guest Photo Wall",
  title: "Shared Event Memories",
  subtitle: "Capture and share candid moments directly with the hosts — no app download required.",
  backToInvite: "Back to Invitation",
  uploadTitle: "Add Your Photo",
  guestNameLabel: "Your Name",
  captionLabel: "Short Note (optional)",
  choosePhotoLabel: "Select Photo (JPEG, PNG, WebP)",
  uploadCta: "Upload to Photo Wall",
  uploadingLabel: "Uploading…",
  emptyState: "No guest photos yet — be the first to share a moment.",
  demoNotice: "Showcase preview: live guest uploads activate automatically on Signature and Royal Event Passes.",
  upgradeNotice: "The Guest Photo Wall unlocks on Signature (500 photos) and Royal (unlimited) passes.",
  openWallCta: "Open Guest Photo Wall",
  studioTabLabel: "Photo Wall & QR",
  tableQrTitle: "Photo Wall Table QR",
  photosCountLabel: "Photos",
  unlimitedLabel: "Unlimited",
  deletePhotoLabel: "Remove",
  downloadLabel: "Download",
};

const PHOTO_WALL_COPY: Record<Locale, PhotoWallCopy> = {
  EN: EN_COPY,
  DE: {
    eyebrow: "Gäste-Foto-Wall",
    title: "Gemeinsame Erinnerungen",
    subtitle: "Teile Schnappschüsse direkt mit den Gastgebern — ganz ohne App-Download.",
    backToInvite: "Zurück zur Einladung",
    uploadTitle: "Foto hinzufügen",
    guestNameLabel: "Dein Name",
    captionLabel: "Kurzer Gruß (optional)",
    choosePhotoLabel: "Foto wählen (JPEG, PNG, WebP)",
    uploadCta: "Auf Foto-Wall hochladen",
    uploadingLabel: "Wird hochgeladen…",
    emptyState: "Noch keine Gästefotos — teile als Erste/r einen Moment.",
    demoNotice: "Design-Vorschau: Echte Gäste-Uploads werden mit Signature- und Royal-Pässen aktiviert.",
    upgradeNotice: "Die Gäste-Foto-Wall wird ab Signature (500 Fotos) bzw. Royal (unbegrenzt) freigeschaltet.",
    openWallCta: "Gäste-Foto-Wall öffnen",
    studioTabLabel: "Foto-Wall & QR",
    tableQrTitle: "Tischaufsteller-QR (Foto-Wall)",
    photosCountLabel: "Fotos",
    unlimitedLabel: "Unbegrenzt",
    deletePhotoLabel: "Entfernen",
    downloadLabel: "Herunterladen",
  },
  TR: {
    eyebrow: "Misafir Fotoğraf Duvarı",
    title: "Ortak Anılar",
    subtitle: "Uygulama indirmeden en güzel anları doğrudan ev sahipleriyle paylaşın.",
    backToInvite: "Davetiyeye Dön",
    uploadTitle: "Fotoğraf Ekle",
    guestNameLabel: "Adınız",
    captionLabel: "Kısa Not (isteğe bağlı)",
    choosePhotoLabel: "Fotoğraf Seç (JPEG, PNG, WebP)",
    uploadCta: "Fotoğraf Duvarına Yükle",
    uploadingLabel: "Yükleniyor…",
    emptyState: "Henüz fotoğraf yok — ilk anıyı siz paylaşın.",
    demoNotice: "Tasarım önizlemesi: Canlı misafir yüklemeleri Signature ve Royal paketlerinde aktiftir.",
    upgradeNotice: "Misafir Fotoğraf Duvarı Signature (500 fotoğraf) ve Royal (sınırsız) paketlerinde açılır.",
    openWallCta: "Fotoğraf Duvarını Aç",
    studioTabLabel: "Fotoğraf Duvarı & QR",
    tableQrTitle: "Masa Üstü Fotoğraf QR",
    photosCountLabel: "Fotoğraf",
    unlimitedLabel: "Sınırsız",
    deletePhotoLabel: "Kaldır",
    downloadLabel: "İndir",
  },
  AR: {
    eyebrow: "حائط صور الضيوف",
    title: "ذكريات الحفل المشتركة",
    subtitle: "شارك أجمل اللحظات مباشرة مع المضيفين دون تحميل أي تطبيق.",
    backToInvite: "العودة إلى الدعوة",
    uploadTitle: "أضف صورتك",
    guestNameLabel: "اسمك",
    captionLabel: "ملاحظة قصيرة (اختياري)",
    choosePhotoLabel: "اختر صورة (JPEG, PNG, WebP)",
    uploadCta: "رفع إلى حائط الصور",
    uploadingLabel: "جاري الرفع…",
    emptyState: "لا توجد صور بعد — كن أول من يشارك لحظة.",
    demoNotice: "معاينة تجريبية: يتم تفعيل رفع صور الضيوف مع باقات Signature و Royal.",
    upgradeNotice: "يتوفر حائط الصور في باقة Signature (500 صورة) و Royal (غير محدود).",
    openWallCta: "فتح حائط صور الضيوف",
    studioTabLabel: "حائط الصور و QR",
    tableQrTitle: "رمز QR للطاولات",
    photosCountLabel: "الصور",
    unlimitedLabel: "غير محدود",
    deletePhotoLabel: "حذف",
    downloadLabel: "تحميل",
  },
  FR: {
    ...EN_COPY,
    eyebrow: "Mur Photo des Invités",
    title: "Souvenirs Partagés",
    subtitle: "Partagez vos photos directement avec les hôtes — sans application.",
    backToInvite: "Retour à l'invitation",
    uploadTitle: "Ajouter une photo",
    guestNameLabel: "Votre nom",
    captionLabel: "Petit mot (optionnel)",
    uploadCta: "Publier sur le mur",
    uploadingLabel: "Envoi…",
    emptyState: "Aucune photo pour le moment — partagez le premier souvenir.",
    openWallCta: "Ouvrir le mur photo",
    studioTabLabel: "Mur Photo & QR",
    downloadLabel: "Télécharger",
  },
  ES: {
    ...EN_COPY,
    eyebrow: "Muro de Fotos",
    title: "Recuerdos Compartidos",
    subtitle: "Comparte tus fotos directamente con los anfitriones sin descargar apps.",
    backToInvite: "Volver a la invitación",
    uploadTitle: "Añadir foto",
    guestNameLabel: "Tu nombre",
    captionLabel: "Nota corta (opcional)",
    uploadCta: "Subir al muro",
    uploadingLabel: "Subiendo…",
    emptyState: "Aún no hay fotos — sé el primero en compartir un recuerdo.",
    openWallCta: "Abrir muro de fotos",
    studioTabLabel: "Muro de Fotos & QR",
    downloadLabel: "Descargar",
  },
  IT: {
    ...EN_COPY,
    eyebrow: "Galleria degli Ospiti",
    title: "Ricordi Condivisi",
    subtitle: "Condividi i momenti più belli direttamente con gli sposi.",
    backToInvite: "Torna all'invito",
    uploadTitle: "Aggiungi una foto",
    guestNameLabel: "Il tuo nome",
    uploadCta: "Carica foto",
    uploadingLabel: "Caricamento…",
    openWallCta: "Apri Galleria Foto",
    studioTabLabel: "Galleria & QR",
    downloadLabel: "Scarica",
  },
  NL: {
    ...EN_COPY,
    eyebrow: "Gasten Fotomuur",
    title: "Gedeelde Herinneringen",
    backToInvite: "Terug naar uitnodiging",
    uploadTitle: "Foto toevoegen",
    guestNameLabel: "Jouw naam",
    uploadCta: "Plaats op fotomuur",
    openWallCta: "Open Fotomuur",
    studioTabLabel: "Fotomuur & QR",
    downloadLabel: "Downloaden",
  },
  RU: {
    ...EN_COPY,
    eyebrow: "Фотостена гостей",
    title: "Общие воспоминания",
    backToInvite: "Назад к приглашению",
    uploadTitle: "Добавить фото",
    guestNameLabel: "Ваше имя",
    uploadCta: "Загрузить фото",
    openWallCta: "Открыть фотостену",
    studioTabLabel: "Фотостена & QR",
    downloadLabel: "Скачать",
  },
  PL: {
    ...EN_COPY,
    eyebrow: "Ściana Zdjęć Gości",
    title: "Wspólne Wspomnienia",
    backToInvite: "Powrót do zaproszenia",
    uploadTitle: "Dodaj zdjęcie",
    guestNameLabel: "Twoje imię",
    uploadCta: "Wyślij na ścianę zdjęć",
    openWallCta: "Otwórz ścianę zdjęć",
    studioTabLabel: "Zdjęcia & QR",
    downloadLabel: "Pobierz",
  },
  PT: {
    ...EN_COPY,
    eyebrow: "Mural de Fotos",
    title: "Memórias Partilhadas",
    backToInvite: "Voltar ao convite",
    uploadTitle: "Adicionar foto",
    guestNameLabel: "Seu nome",
    uploadCta: "Enviar para o mural",
    openWallCta: "Abrir Mural de Fotos",
    studioTabLabel: "Mural & QR",
    downloadLabel: "Descarregar",
  },
  SQ: {
    ...EN_COPY,
    eyebrow: "Muri i Fotove të Mysafirëve",
    title: "Kujtime të Përbashkëta",
    backToInvite: "Kthehu te ftesa",
    uploadTitle: "Shto një foto",
    guestNameLabel: "Emri juaj",
    uploadCta: "Ngarko në murin e fotove",
    openWallCta: "Hap Murin e Fotove",
    studioTabLabel: "Foto & QR",
    downloadLabel: "Shkarko",
  },
};

export function getPhotoWallCopy(locale: Locale): PhotoWallCopy {
  return PHOTO_WALL_COPY[locale] ?? EN_COPY;
}
