import PricingCheckoutGrid from "@/components/home/PricingCheckoutGrid";
import SectionHeading from "@/components/home/SectionHeading";
import type { Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import { getUpsellCopy } from "@/translations/upsellCopy";

interface PricingSectionProps {
  copy: ITranslation["Pricing"];
  locale?: Locale;
  templateSlug?: string;
}

export default function PricingSection({ copy, locale = "EN", templateSlug }: PricingSectionProps) {
  const upsellCopy = getUpsellCopy(locale);

  return (
    <section className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} align="center" />
      <PricingCheckoutGrid copy={copy} upsellCopy={upsellCopy} locale={locale} templateSlug={templateSlug} />
    </section>
  );
}
