import type { Metadata } from "next";
import SiteFooter from "@/components/footer/SiteFooter";
import PricingSection from "@/components/home/PricingSection";
import PricingUpsellSuite from "@/components/home/PricingUpsellSuite";
import SiteHeader from "@/components/navigation/SiteHeader";
import JsonLdScript from "@/components/seo/JsonLdScript";
import { buildPricingFaqJsonLd } from "@/lib/seo/jsonLd";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";
import { getUpsellCopy } from "@/translations/upsellCopy";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { t, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(t.PricingMeta, urlLocale);
}

export default async function PricingPage() {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);
  const upsellCopy = getUpsellCopy(locale);

  return (
    <>
      <JsonLdScript data={buildPricingFaqJsonLd()} />
      <SiteHeader locale={locale} currentPath="/pricing" nav={t.Nav} />
      <main className="flex-1">
        <PricingSection copy={t.Pricing} locale={locale} />
        <PricingUpsellSuite copy={upsellCopy} locale={locale} />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
