import type { Metadata } from "next";
import ForgotPasswordCard from "@/components/auth/ForgotPasswordCard";
import SiteHeader from "@/components/navigation/SiteHeader";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { t, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(t.LoginMeta, urlLocale);
}

export default async function ForgotPasswordPage() {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);

  return (
    <>
      <SiteHeader locale={locale} currentPath="/forgot-password" nav={t.Nav} />
      <main className="flex-1 px-5 pb-28 pt-10 sm:py-16">
        <ForgotPasswordCard copy={t.Auth} locale={locale} />
      </main>
    </>
  );
}
