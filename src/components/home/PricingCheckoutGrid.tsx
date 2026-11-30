// Needs interactive state to coordinate tier cards with optional checkout order-bump add-ons
"use client";

import { useState } from "react";
import AddonBumpSelector from "@/components/home/AddonBumpSelector";
import PricingTierCard from "@/components/home/PricingTierCard";
import { PRICING_TIERS } from "@/lib/constants";
import { computeAddonsTotalEur } from "@/lib/upsellCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import type { UpsellCopy } from "@/translations/upsellCopy";
import type { AddonId } from "@/types/upsell.types";

interface PricingCheckoutGridProps {
  copy: ITranslation["Pricing"];
  upsellCopy: UpsellCopy;
  templateSlug?: string;
}

export default function PricingCheckoutGrid({ copy, upsellCopy, templateSlug }: PricingCheckoutGridProps) {
  const [selectedAddons, setSelectedAddons] = useState<AddonId[]>([]);

  function toggleAddon(id: AddonId) {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  const addonsTotalEur = computeAddonsTotalEur(selectedAddons);

  return (
    <>
      <div className="mt-14 grid items-stretch gap-7 lg:grid-cols-3">
        {PRICING_TIERS.map((tier, idx) => (
          <PricingTierCard
            key={tier.id}
            tier={tier}
            features={copy.tierFeatures[tier.id]}
            oneTimeLabel={copy.oneTimeLabel}
            ctaLabel={ctaLabelWithTotal(copy.ctaLabel, addonsTotalEur)}
            popular={tier.id === "signature"}
            index={idx}
            templateSlug={templateSlug}
            addons={selectedAddons}
            addonsTotalEur={addonsTotalEur}
          />
        ))}
      </div>

      <AddonBumpSelector selectedAddons={selectedAddons} copy={upsellCopy} onToggle={toggleAddon} />
    </>
  );
}

function ctaLabelWithTotal(baseLabel: string, addonsTotalEur: number): string {
  return addonsTotalEur > 0 ? `${baseLabel} + Add-Ons` : baseLabel;
}
