import type { Metadata } from "next";
import SiteFooter from "@/components/footer/SiteFooter";
import LegalDocumentCard from "@/components/legal/LegalDocumentCard";
import SiteHeader from "@/components/navigation/SiteHeader";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { t, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(t.TermsMeta, urlLocale);
}

export default async function TermsPage() {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);

  return (
    <>
      <SiteHeader locale={locale} currentPath="/terms" nav={t.Nav} />
      <main className="flex-1 px-5 py-16">
        <LegalDocumentCard
          title={t.Footer.terms}
          paragraphs={[
            "Essential (€29), Signature (€49), and Royal (€79) event passes are one-time digital product licenses per event.",
            "Payments are processed securely via Stripe. Access to Studio features activates immediately upon confirmed checkout.",
            "Hosts are responsible for the accuracy of event dates, venue details, and invited guest communications.",
          ]}
        />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
