// Needs Stripe Checkout redirect and partner quote trigger for B2B credit packs
"use client";

import { useState } from "react";
import { Building2, Check, Sparkles } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { AGENCY_ROYAL_PACK } from "@/lib/upsellCatalog";
import type { UpsellCopy } from "@/translations/upsellCopy";
import type { BespokePackageId } from "@/types/upsell.types";

interface PartnerPackagesSectionProps {
  copy: UpsellCopy["partner"];
  onRequestPartner: (packageId: BespokePackageId) => void;
}

export default function PartnerPackagesSection({ copy, onRequestPartner }: PartnerPackagesSectionProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleBuyPack() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ checkoutMode: "agency_pack" }),
      });
      const json = (await res.json()) as { success?: boolean; data?: { url?: string }; error?: string };
      if (json.success && json.data?.url) {
        window.location.assign(json.data.url);
        return;
      }
      setError(json.error ?? "Checkout unavailable.");
    } catch {
      setError("Network error while starting checkout.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} align="center" />

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        <SpotlightCard highlighted className="lg:col-span-7" coreClassName="flex flex-col justify-between p-7 sm:p-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-editorial text-3xl font-semibold text-[var(--ink)]">{copy.packTitle}</h3>
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/12 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                <Sparkles className="h-3 w-3" /> -{Math.round((1 - AGENCY_ROYAL_PACK.priceEur / AGENCY_ROYAL_PACK.regularPriceEur) * 100)}% B2B
              </span>
            </div>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">{copy.packDesc}</p>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-editorial text-5xl font-semibold text-[var(--ink)]">€{AGENCY_ROYAL_PACK.priceEur}</span>
              <span className="text-sm text-[var(--ink-muted)] line-through">€{AGENCY_ROYAL_PACK.regularPriceEur}</span>
            </div>
            <ul className="mt-5 space-y-2.5 text-xs text-[var(--ink-muted)]">
              {copy.packBullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <button
              type="button"
              disabled={loading}
              onClick={() => void handleBuyPack()}
              className="w-full cursor-pointer rounded-full bg-[var(--accent)] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--accent-ink)] transition-opacity hover:opacity-92"
            >
              {loading ? "…" : copy.packCta}
            </button>
            {error && <p className="mt-2 text-center text-xs text-amber-600">{error}</p>}
          </div>
        </SpotlightCard>

        <SpotlightCard className="lg:col-span-5" coreClassName="flex flex-col justify-between p-7 sm:p-8">
          <div>
            <Building2 className="h-6 w-6 text-[var(--accent)]" />
            <h3 className="font-editorial mt-4 text-3xl font-semibold text-[var(--ink)]">{copy.monthlyTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">{copy.monthlyDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => onRequestPartner("partner-agency")}
            className="mt-8 w-full cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--ink)] hover:border-[var(--accent)]"
          >
            {copy.monthlyCta}
          </button>
        </SpotlightCard>
      </div>
    </section>
  );
}
