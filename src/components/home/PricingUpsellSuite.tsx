// Needs client state to prefill CustomRequestForm when a bespoke or partner quote button is clicked
"use client";

import { useState } from "react";
import BespokeAtelierSection from "@/components/home/BespokeAtelierSection";
import CustomRequestForm from "@/components/home/CustomRequestForm";
import PartnerPackagesSection from "@/components/home/PartnerPackagesSection";
import type { Locale } from "@/lib/localeCatalog";
import type { UpsellCopy } from "@/translations/upsellCopy";
import type { BespokePackageId } from "@/types/upsell.types";

interface PricingUpsellSuiteProps {
  copy: UpsellCopy;
  locale: Locale;
}

export default function PricingUpsellSuite({ copy, locale }: PricingUpsellSuiteProps) {
  const [selectedPkg, setSelectedPkg] = useState<BespokePackageId>("bespoke-design");

  function selectAndScroll(pkgId: BespokePackageId) {
    setSelectedPkg(pkgId);
    const el = document.getElementById("bespoke-request");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <BespokeAtelierSection copy={copy.bespoke} locale={locale} onRequestQuote={selectAndScroll} />
      <PartnerPackagesSection copy={copy.partner} locale={locale} onRequestPartner={selectAndScroll} />
      <CustomRequestForm copy={copy.requestForm} locale={locale} packageId={selectedPkg} onPackageChange={setSelectedPkg} />
    </>
  );
}
