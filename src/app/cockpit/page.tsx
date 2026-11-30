import type { Metadata } from "next";
import { headers } from "next/headers";
import CockpitDashboard from "@/components/cockpit/CockpitDashboard";
import SiteFooter from "@/components/footer/SiteFooter";
import SiteHeader from "@/components/navigation/SiteHeader";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { t, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(t.LoginMeta, urlLocale);
}

export default async function CockpitPage() {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);
  const hdrs = await headers();
  const userName = decodeURIComponent(hdrs.get("x-user-name") ?? "Admin");

  return (
    <>
      <SiteHeader locale={locale} currentPath="/cockpit" nav={t.Nav} />
      <main className="flex-1 px-5 py-12">
        <CockpitDashboard userName={userName} />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
