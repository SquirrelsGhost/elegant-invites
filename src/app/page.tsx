import type { Metadata } from "next";
import SiteFooter from "@/components/footer/SiteFooter";
import BespokeTeaserBanner from "@/components/home/BespokeTeaserBanner";
import HeroSection from "@/components/home/HeroSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import PricingSection from "@/components/home/PricingSection";
import TemplateShowcaseSection from "@/components/home/TemplateShowcaseSection";
import SiteHeader from "@/components/navigation/SiteHeader";
import JsonLdScript from "@/components/seo/JsonLdScript";
import { buildOrganizationAndWebsiteJsonLd, buildPricingFaqJsonLd } from "@/lib/seo/jsonLd";
import { MetaTagService } from "@/services/MetaTagService";
import { TranslationService } from "@/services/TranslationService";

// Reads request-time data (cookies/headers) for locale detection.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { t, urlLocale } = await TranslationService.GetSeoTranslations();
  return MetaTagService.CreateMetaTags(t.HomeMeta, urlLocale);
}

export default async function HomePage() {
  const locale = await TranslationService.GetUserLocale();
  const t = TranslationService.GetTranslations(locale);

  return (
    <>
      <JsonLdScript data={buildOrganizationAndWebsiteJsonLd(locale)} />
      <JsonLdScript data={buildPricingFaqJsonLd()} />
      <SiteHeader locale={locale} currentPath="/" nav={t.Nav} />
      <main className="flex-1">
        <HeroSection
          locale={locale}
          copy={t.Hero}
          previewCta={t.Showcase.previewCta}
          customizeCta={t.Showcase.customizeCta}
        />
        <TemplateShowcaseSection locale={locale} copy={t.Showcase} limit={6} />
        <HowItWorksSection copy={t.HowItWorks} />
        <PricingSection copy={t.Pricing} locale={locale} />
        <BespokeTeaserBanner locale={locale} />
      </main>
      <SiteFooter locale={locale} copy={t.Footer} />
    </>
  );
}
