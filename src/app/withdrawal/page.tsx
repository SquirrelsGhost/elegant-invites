import type { Metadata } from "next";
import SiteFooter from "@/components/footer/SiteFooter";
import LegalDocumentCard from "@/components/legal/LegalDocumentCard";
import SiteHeader from "@/components/navigation/SiteHeader";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";
import { getLegalDocsCopy, getWithdrawalMeta } from "@/translations/legalDocsCopy";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { seoLocale, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(getWithdrawalMeta(seoLocale), urlLocale);
}

export default async function WithdrawalPage() {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);
  const docs = getLegalDocsCopy(locale);

  return (
    <>
      <SiteHeader locale={locale} currentPath="/withdrawal" nav={t.Nav} />
      <main className="flex-1 px-5 py-16">
        <LegalDocumentCard
          title={docs.withdrawal.title}
          updatedLabel={docs.withdrawal.updatedLabel}
          sections={docs.withdrawal.sections}
          locale={locale}
          activePath="/withdrawal"
        />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
