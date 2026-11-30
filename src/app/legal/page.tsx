import type { Metadata } from "next";
import SiteFooter from "@/components/footer/SiteFooter";
import LegalDocumentCard from "@/components/legal/LegalDocumentCard";
import SiteHeader from "@/components/navigation/SiteHeader";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";
import { getLegalDocsCopy } from "@/translations/legalDocsCopy";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { t, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(t.LegalMeta, urlLocale);
}

export default async function LegalPage() {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);
  const docs = getLegalDocsCopy(locale);

  return (
    <>
      <SiteHeader locale={locale} currentPath="/legal" nav={t.Nav} />
      <main className="flex-1 px-5 py-16">
        <LegalDocumentCard
          title={docs.legal.title}
          updatedLabel={docs.legal.updatedLabel}
          sections={docs.legal.sections}
          locale={locale}
          activePath="/legal"
        />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
