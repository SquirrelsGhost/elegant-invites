import type { Metadata } from "next";
import LoginPortalCard from "@/components/auth/LoginPortalCard";
import SiteHeader from "@/components/navigation/SiteHeader";
import { MetaTagService } from "@/services/MetaTagService";
import { buildLocalizedPath } from "@/lib/seoLocales";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { t, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(t.LoginMeta, urlLocale);
}

export default async function LoginPage(props: PageProps<"/login">) {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);
  const sp = await props.searchParams;
  const rawRedirect = typeof sp.redirect === "string" ? sp.redirect : buildLocalizedPath("/studio", locale);
  const safeRedirect = rawRedirect.startsWith("/") && !rawRedirect.startsWith("//") ? rawRedirect : "/studio";
  const initialMode = sp.mode === "register" ? "register" : "login";
  const checkoutSessionId = typeof sp.session_id === "string" ? sp.session_id.trim() : undefined;

  return (
    <>
      <SiteHeader locale={locale} currentPath="/login" nav={t.Nav} />
      <main className="flex-1 px-5 pb-28 pt-10 sm:py-16">
        <LoginPortalCard
          copy={t.Auth}
          locale={locale}
          redirectTo={safeRedirect}
          initialMode={initialMode}
          checkoutSessionId={checkoutSessionId}
        />
      </main>
    </>
  );
}
