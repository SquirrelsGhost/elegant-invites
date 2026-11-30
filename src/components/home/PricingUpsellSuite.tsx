// Needs client state to prefill CustomRequestForm when a bespoke or partner quote button is clicked
"use client";

import { useState } from "react";
import BespokeAtelierSection from "@/components/home/BespokeAtelierSection";
import CustomRequestForm from "@/components/home/CustomRequestForm";
import PartnerPackagesSection from "@/components/home/PartnerPackagesSection";
import type { UpsellCopy } from "@/translations/upsellCopy";
import type { BespokePackageId } from "@/types/upsell.types";

interface PricingUpsellSuiteProps {
  copy: UpsellCopy;
}

export default function PricingUpsellSuite({ copy }: PricingUpsellSuiteProps) {
  const [selectedPkg, setSelectedPkg] = useState<BespokePackageId>("bespoke-design");

  function selectAndScroll(pkgId: BespokePackageId) {
    setSelectedPkg(pkgId);
    const el = document.getElementById("bespoke-request");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <BespokeAtelierSection copy={copy.bespoke} onRequestQuote={selectAndScroll} />
      <PartnerPackagesSection copy={copy.partner} onRequestPartner={selectAndScroll} />
      <CustomRequestForm copy={copy.requestForm} packageId={selectedPkg} onPackageChange={setSelectedPkg} />
    </>
  );
}
