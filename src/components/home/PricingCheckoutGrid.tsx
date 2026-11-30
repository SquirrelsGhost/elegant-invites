// Needs modal state so optional add-on upsells & legal consent appear on checkout click, never inline on the page
"use client";

import { useState } from "react";
import CheckoutUpsellModal from "@/components/home/CheckoutUpsellModal";
import PricingTierCard from "@/components/home/PricingTierCard";
import { PRICING_TIERS } from "@/lib/constants";
import type { Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import type { UpsellCopy } from "@/translations/upsellCopy";
import type { PricingTier } from "@/types/invite.types";

interface PricingCheckoutGridProps {
  copy: ITranslation["Pricing"];
  upsellCopy: UpsellCopy;
  locale: Locale;
  templateSlug?: string;
}

export default function PricingCheckoutGrid({ copy, upsellCopy, locale, templateSlug }: PricingCheckoutGridProps) {
  const [activeTier, setActiveTier] = useState<PricingTier | null>(null);

  return (
    <>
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
            onSelectTier={setActiveTier}
          />
        ))}
      </div>

      {activeTier && (
        <CheckoutUpsellModal
          tier={activeTier}
          locale={locale}
          upsellCopy={upsellCopy}
          ctaLabel={copy.ctaLabel}
          templateSlug={templateSlug}
          onClose={() => setActiveTier(null)}
        />
      )}
    </>
  );
}
