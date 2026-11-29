import type { Metadata } from "next";
import { headers } from "next/headers";
import AccountDashboard from "@/components/account/AccountDashboard";
import SiteFooter from "@/components/footer/SiteFooter";
import SiteHeader from "@/components/navigation/SiteHeader";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { t, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(t.LoginMeta, urlLocale);
}

export default async function AccountPage() {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);
  const hdrs = await headers();
  const userName = decodeURIComponent(hdrs.get("x-user-name") ?? "Host");

  return (
    <>
      <SiteHeader locale={locale} currentPath="/account" nav={t.Nav} />
      <main className="flex-1 px-5 py-16">
        <AccountDashboard userName={userName} locale={locale} copy={t.Account} />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
