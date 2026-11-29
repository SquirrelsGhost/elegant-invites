import type { Metadata } from "next";
import SiteFooter from "@/components/footer/SiteFooter";
import LegalDocumentCard from "@/components/legal/LegalDocumentCard";
import SiteHeader from "@/components/navigation/SiteHeader";
import { SUPPORT_EMAIL } from "@/lib/constants";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { t, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(t.LegalMeta, urlLocale);
}

export default async function LegalPage() {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);

  return (
    <>
      <SiteHeader locale={locale} currentPath="/legal" nav={t.Nav} />
      <main className="flex-1 px-5 py-16">
        <LegalDocumentCard
          title={t.Footer.legal}
          paragraphs={[
            "Operator: Pycie · Emre Ak (https://pycie.com)",
            `Contact: ${SUPPORT_EMAIL} · Platform: https://elegant-invites.com`,
            "All digital stationery suites, templates, and software infrastructure are protected by copyright.",
          ]}
        />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
