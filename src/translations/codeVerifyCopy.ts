import type { Locale } from "@/lib/localeCatalog";

export interface CodeVerifyCopy {
  title: string;
  subtitle: string;
  verifying: string;
  verified: string;
  invalidCode: string;
  resendCode: string;
  codeResent: string;
  skipForNow: string;
  enterCodeButton: string;
  totpPrompt: string;
}

const EN_COPY: CodeVerifyCopy = {
  title: "Verify Your Email",
  subtitle: "Enter the 6-digit code we just sent to your inbox — it verifies automatically on the last digit.",
  verifying: "Verifying code…",
  verified: "Verified — continuing…",
  invalidCode: "Invalid or expired code. Please try again.",
  resendCode: "Send new code",
  codeResent: "A fresh 6-digit code has been sent.",
  skipForNow: "Continue to Studio →",
  enterCodeButton: "Enter 6-digit code",
  totpPrompt: "Enter your 6-digit 2FA authenticator code — verifies automatically.",
};

const CODE_VERIFY_COPY: Record<Locale, CodeVerifyCopy> = {
  EN: EN_COPY,
  DE: {
    title: "E-Mail bestätigen",
    subtitle: "Gib den 6-stelligen Code aus deinem Postfach ein — nach der letzten Ziffer wird sofort automatisch geprüft.",
    verifying: "Code wird geprüft…",
    verified: "Bestätigt — es geht weiter…",
    invalidCode: "Ungültiger oder abgelaufener Code. Bitte erneut versuchen.",
    resendCode: "Neuen Code senden",
    codeResent: "Ein neuer 6-stelliger Code wurde gesendet.",
    skipForNow: "Direkt zum Studio →",
    enterCodeButton: "6-stelligen Code eingeben",
    totpPrompt: "6-stelligen 2FA-Code eingeben — wird automatisch geprüft.",
  },
  TR: {
    title: "E-postanı Doğrula",
    subtitle: "Gelen kutuna gönderilen 6 haneli kodu gir — son rakamdan sonra otomatik doğrulanır.",
    verifying: "Kod doğrulanıyor…",
    verified: "Doğrulandı — devam ediliyor…",
    invalidCode: "Geçersiz veya süresi dolmuş kod. Lütfen tekrar dene.",
    resendCode: "Yeni kod gönder",
    codeResent: "Yeni 6 haneli kod gönderildi.",
    skipForNow: "Stüdyoya devam et →",
    enterCodeButton: "6 haneli kodu gir",
    totpPrompt: "6 haneli 2FA kodunu gir — otomatik doğrulanır.",
  },
  AR: {
    title: "تأكيد البريد الإلكتروني",
    subtitle: "أدخل الرمز المكون من 6 أرقام المرسل إلى بريدك — يتم التحقق تلقائيًا عند آخر رقم.",
    verifying: "جارٍ التحقق من الرمز…",
    verified: "تم التحقق — جارٍ المتابعة…",
    invalidCode: "الرمز غير صالح أو منتهي الصلاحية. حاول مرة أخرى.",
    resendCode: "إرسال رمز جديد",
    codeResent: "تم إرسال رمز جديد مكون من 6 أرقام.",
    skipForNow: "المتابعة إلى الاستوديو ←",
    enterCodeButton: "أدخل الرمز المكون من 6 أرقام",
    totpPrompt: "أدخل رمز المصادقة المكون من 6 أرقام — يتم التحقق تلقائيًا.",
  },
  FR: {
    ...EN_COPY,
    title: "Vérifiez votre e-mail",
    subtitle: "Saisissez le code à 6 chiffres envoyé — vérification et suite automatiques dès le dernier chiffre.",
    verifying: "Vérification en cours…",
    verified: "Vérifié — redirection…",
    invalidCode: "Code invalide ou expiré. Veuillez réessayer.",
    resendCode: "Renvoyer un code",
    codeResent: "Un nouveau code à 6 chiffres a été envoyé.",
    skipForNow: "Continuer vers le Studio →",
    enterCodeButton: "Saisir le code à 6 chiffres",
  },
  ES: {
    ...EN_COPY,
    title: "Verifica tu correo",
    subtitle: "Introduce el código de 6 dígitos enviado — se verifica y continúa automáticamente al último dígito.",
    verifying: "Verificando código…",
    verified: "Verificado — continuando…",
    invalidCode: "Código inválido o caducado. Inténtalo de nuevo.",
    resendCode: "Enviar nuevo código",
    codeResent: "Se ha enviado un nuevo código de 6 dígitos.",
    skipForNow: "Ir al Estudio →",
    enterCodeButton: "Introducir código de 6 dígitos",
  },
  IT: {
    ...EN_COPY,
    title: "Verifica la tua email",
    subtitle: "Inserisci il codice a 6 cifre inviato — verifica automatica all'ultima cifra.",
    verifying: "Verifica in corso…",
    verified: "Verificato — reindirizzamento…",
    invalidCode: "Codice non valido o scaduto. Riprova.",
    resendCode: "Invia nuovo codice",
    skipForNow: "Vai allo Studio →",
    enterCodeButton: "Inserisci codice a 6 cifre",
  },
  NL: {
    ...EN_COPY,
    title: "Bevestig je e-mail",
    subtitle: "Voer de 6-cijferige code in — wordt automatisch gecontroleerd na het laatste cijfer.",
    verifying: "Code controleren…",
    verified: "Bevestigd — doorgaan…",
    invalidCode: "Ongeldige of verlopen code. Probeer opnieuw.",
    resendCode: "Nieuwe code sturen",
    skipForNow: "Verder naar Studio →",
    enterCodeButton: "6-cijferige code invoeren",
  },
  RU: {
    ...EN_COPY,
    title: "Подтвердите почту",
    subtitle: "Введите 6-значный код из письма — проверка выполнится автоматически после последней цифры.",
    verifying: "Проверка кода…",
    verified: "Подтверждено — переходим…",
    invalidCode: "Неверный или просроченный код. Попробуйте снова.",
    resendCode: "Отправить новый код",
    skipForNow: "Перейти в Студию →",
    enterCodeButton: "Ввести 6-значный код",
  },
  PL: {
    ...EN_COPY,
    title: "Potwierdź e-mail",
    subtitle: "Wpisz 6-cyfrowy kod z wiadomości — weryfikacja uruchomi się automatycznie po ostatniej cyfrze.",
    verifying: "Sprawdzanie kodu…",
    verified: "Zweryfikowano — przechodzimy dalej…",
    invalidCode: "Nieprawidłowy lub wygasły kod. Spróbuj ponownie.",
    resendCode: "Wyślij nowy kod",
    skipForNow: "Przejdź do Studia →",
    enterCodeButton: "Wpisz 6-cyfrowy kod",
  },
  PT: {
    ...EN_COPY,
    title: "Verifique o seu e-mail",
    subtitle: "Introduza o código de 6 dígitos enviado — verifica automaticamente no último dígito.",
    verifying: "A verificar código…",
    verified: "Verificado — a continuar…",
    invalidCode: "Código inválido ou expirado. Tente novamente.",
    resendCode: "Enviar novo código",
    skipForNow: "Continuar para o Studio →",
    enterCodeButton: "Introduzir código de 6 dígitos",
  },
  SQ: {
    ...EN_COPY,
    title: "Verifiko Email-in",
    subtitle: "Vendos kodin 6-shifror të dërguar — verifikohet automatikisht pas shifrës së fundit.",
    verifying: "Duke verifikuar kodin…",
    verified: "U verifikua — duke vazhduar…",
    invalidCode: "Kod i pavlefshëm ose i skaduar. Provo përsëri.",
    resendCode: "Dërgo kod të ri",
    skipForNow: "Vazhdo te Studio →",
    enterCodeButton: "Vendos kodin 6-shifror",
  },
};

export function getCodeVerifyCopy(locale: Locale): CodeVerifyCopy {
  return CODE_VERIFY_COPY[locale] ?? EN_COPY;
}
