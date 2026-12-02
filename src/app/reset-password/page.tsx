import type { Metadata } from "next";
import ResetPasswordCard from "@/components/auth/ResetPasswordCard";
import SiteHeader from "@/components/navigation/SiteHeader";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { t, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(t.LoginMeta, urlLocale);
}

export default async function ResetPasswordPage(props: PageProps<"/reset-password">) {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);
  const sp = await props.searchParams;
  const token = typeof sp.token === "string" ? sp.token.trim() : "";

  return (
    <>
      <SiteHeader locale={locale} currentPath="/reset-password" nav={t.Nav} />
      <main className="flex-1 px-5 pb-28 pt-10 sm:py-16">
        <ResetPasswordCard token={token} copy={t.Auth} locale={locale} />
      </main>
    </>
  );
}
