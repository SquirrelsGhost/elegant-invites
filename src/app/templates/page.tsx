import type { Metadata } from "next";
import SiteFooter from "@/components/footer/SiteFooter";
import TemplateShowcaseSection from "@/components/home/TemplateShowcaseSection";
import SiteHeader from "@/components/navigation/SiteHeader";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { t, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(t.TemplatesMeta, urlLocale);
}

export default async function TemplatesPage() {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);

  return (
    <>
      <SiteHeader locale={locale} currentPath="/templates" nav={t.Nav} />
      <main className="flex-1">
        <TemplateShowcaseSection locale={locale} copy={t.Showcase} showFilters={true} />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
