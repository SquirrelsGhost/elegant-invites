import PricingTierCard from "@/components/home/PricingTierCard";
import SectionHeading from "@/components/home/SectionHeading";
import { PRICING_TIERS } from "@/lib/constants";
import type { ITranslation } from "@/translations/ITranslation";

interface PricingSectionProps {
  copy: ITranslation["Pricing"];
  templateSlug?: string;
}

export default function PricingSection({ copy, templateSlug }: PricingSectionProps) {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} align="center" />

      <div className="mt-14 grid items-stretch gap-7 lg:grid-cols-3">
        {PRICING_TIERS.map((tier, idx) => (
          <PricingTierCard
            key={tier.id}
            tier={tier}
            features={copy.tierFeatures[tier.id]}
            oneTimeLabel={copy.oneTimeLabel}
            ctaLabel={copy.ctaLabel}
            popular={tier.id === "signature"}
            index={idx}
            templateSlug={templateSlug}
          />
        ))}
      </div>
    </section>
  );
}
