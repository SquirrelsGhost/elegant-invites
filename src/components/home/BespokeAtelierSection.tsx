// Needs Stripe Checkout redirect, mandatory checkout consent, and quote-scroll action for bespoke services
"use client";

import { useState } from "react";
import { Check, Crown } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import CheckoutConsentNotice from "@/components/legal/CheckoutConsentNotice";
import SpotlightCard from "@/components/motion/SpotlightCard";
import type { Locale } from "@/lib/localeCatalog";
import { BESPOKE_PACKAGES } from "@/lib/upsellCatalog";
import { getLegalUiCopy } from "@/translations/legalDocsCopy";
import type { UpsellCopy } from "@/translations/upsellCopy";
import type { BespokePackageId } from "@/types/upsell.types";

interface BespokeAtelierSectionProps {
  copy: UpsellCopy["bespoke"];
  locale: Locale;
  onRequestQuote: (packageId: BespokePackageId) => void;
}

export default function BespokeAtelierSection({ copy, locale, onRequestQuote }: BespokeAtelierSectionProps) {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [waiveWithdrawal, setWaiveWithdrawal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ui = getLegalUiCopy(locale);

  async function handleInstantCheckout(pkgId: string) {
    if (!waiveWithdrawal) {
      setError(ui.checkoutConsentError);
      return;
    }
    setBusyId(pkgId);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ checkoutMode: "bespoke_package", bespokePackageId: pkgId, waiveWithdrawal: true }),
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
      setBusyId(null);
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} align="center" />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {BESPOKE_PACKAGES.map((pkg) => {
          const entry = copy.packages[pkg.id];
          return (
            <SpotlightCard key={pkg.id} highlighted={pkg.featured} className="h-full" coreClassName="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial text-2xl font-semibold text-[var(--ink)]">{entry.name}</h3>
                  {pkg.featured && <Crown className="h-4 w-4 shrink-0 text-[var(--accent)]" />}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">{entry.tagline}</p>

                <div className="mt-4 flex items-baseline gap-1.5 border-b border-[var(--border)]/80 pb-4">
                  {pkg.startingFrom && <span className="text-xs text-[var(--ink-muted)]">{copy.startingFromPrefix}</span>}
                  <span className="font-editorial text-4xl font-semibold text-[var(--ink)]">€{pkg.priceEur}</span>
                </div>

                <ul className="mt-4 space-y-2.5 text-xs text-[var(--ink-muted)]">
                  {entry.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                {pkg.instantCheckout ? (
                  <button
                    type="button"
                    disabled={busyId !== null}
                    onClick={() => void handleInstantCheckout(pkg.id)}
                    className="w-full cursor-pointer rounded-full bg-[var(--ink)] px-4 py-2.5 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                  >
                    {busyId === pkg.id ? "…" : entry.ctaInstant}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onRequestQuote(pkg.id)}
                    className="w-full cursor-pointer rounded-full bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-92"
                  >
                    {entry.ctaQuote}
                  </button>
                )}
                {pkg.instantCheckout && (
                  <button
                    type="button"
                    onClick={() => onRequestQuote(pkg.id)}
                    className="w-full cursor-pointer rounded-full border border-[var(--border)] px-4 py-2 text-[11px] font-semibold text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                  >
                    {entry.ctaQuote}
                  </button>
                )}
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      <div className="mt-8">
        <CheckoutConsentNotice
          locale={locale}
          checked={waiveWithdrawal}
          onChange={(checked) => {
            setWaiveWithdrawal(checked);
            if (checked) setError(null);
          }}
          error={error}
        />
      </div>
    </section>
  );
}
