// Needs client state to open the CheckoutUpsellModal for new passes & handle tier upgrades
"use client";

import { useState } from "react";
import { Crown, Sparkles } from "lucide-react";
import CheckoutUpsellModal from "@/components/home/CheckoutUpsellModal";
import CheckoutConsentNotice from "@/components/legal/CheckoutConsentNotice";
import { PRICING_TIERS } from "@/lib/constants";
import type { Locale } from "@/lib/localeCatalog";
import { getLegalUiCopy } from "@/translations/legalDocsCopy";
import { getUpsellCopy } from "@/translations/upsellCopy";
import type { EventPassOrder } from "@/types/billing.types";
import type { PricingTier, PricingTierId } from "@/types/invite.types";

interface StudioPassBarProps {
  locale?: Locale;
  activePassTier: PricingTierId | null;
  availablePasses: readonly EventPassOrder[];
  isAdminOrDev: boolean;
  templateSlug: string;
  invitationId: string | null;
  hasSecondaryLocale?: boolean;
  saving: boolean;
  onPublish: () => void;
  onSaveBeforeCheckout: () => Promise<string | null>;
}

const UPGRADE_OPTIONS: Record<PricingTierId, readonly { target: PricingTierId; label: string; delta: number }[]> = {
  essential: [
    { target: "signature", label: "Signature", delta: 20 },
    { target: "royal", label: "Royal", delta: 50 },
  ],
  signature: [{ target: "royal", label: "Royal", delta: 30 }],
  royal: [],
};

export default function StudioPassBar({
  locale = "EN",
  activePassTier,
  availablePasses,
  isAdminOrDev,
  templateSlug,
  invitationId,
  hasSecondaryLocale = false,
  saving,
  onPublish,
  onSaveBeforeCheckout,
}: StudioPassBarProps) {
  const [selectedTier, setSelectedTier] = useState<PricingTierId>("signature");
  const [modalTier, setModalTier] = useState<PricingTier | null>(null);
  const [waiveWithdrawal, setWaiveWithdrawal] = useState(false);
  const [busyTier, setBusyTier] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const ui = getLegalUiCopy(locale);

  async function startUpgradeCheckout(tierId: PricingTierId) {
    if (!waiveWithdrawal) {
      setError(ui.checkoutConsentError);
      return;
    }
    setBusyTier(tierId);
    setError(null);
    try {
      const resolvedId = invitationId ?? (await onSaveBeforeCheckout());
      if (!resolvedId) {
        setError("Please fill in Hosts & Title before upgrading.");
        return;
      }
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ checkoutMode: "pass", tierId, templateSlug, invitationId: resolvedId, waiveWithdrawal: true }),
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
      setBusyTier(null);
    }
  }

  if (activePassTier || isAdminOrDev) {
    const tierLabel = isAdminOrDev ? "Royal (Studio)" : PRICING_TIERS.find((t) => t.id === activePassTier)?.name ?? "Active";
    const upgrades = activePassTier && !isAdminOrDev ? UPGRADE_OPTIONS[activePassTier] : [];
    return (
      <div className="space-y-2 rounded-2xl border border-[var(--accent)]/35 bg-[var(--accent)]/8 p-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)]">
            <Crown className="h-3.5 w-3.5 text-[var(--accent)]" /> {tierLabel} Pass Active
          </span>
          {upgrades.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {upgrades.map((up) => (
                <button
                  key={up.target}
                  type="button"
                  disabled={busyTier !== null}
                  onClick={() => void startUpgradeCheckout(up.target)}
                  className="cursor-pointer rounded-full border border-[var(--accent)]/50 bg-[var(--surface)] px-3 py-1 font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                >
                  {busyTier === up.target ? "…" : `Upgrade to ${up.label} (+€${up.delta})`}
                </button>
              ))}
            </div>
          )}
        </div>
        {upgrades.length > 0 && (
          <CheckoutConsentNotice
            locale={locale}
            compact
            checked={waiveWithdrawal}
            onChange={(checked) => {
              setWaiveWithdrawal(checked);
              if (checked) setError(null);
            }}
            error={error}
          />
        )}
      </div>
    );
  }

  if (availablePasses.length > 0) {
    const nextPass = availablePasses[0];
    const passName = PRICING_TIERS.find((t) => t.id === nextPass.tier)?.name ?? nextPass.tier;
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 p-4 text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)]">
          <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
          {availablePasses.length} unassigned pass ready ({passName})
        </span>
        <button
          type="button"
          disabled={saving}
          onClick={onPublish}
          className="cursor-pointer rounded-full bg-[var(--accent)] px-4 py-2 font-semibold uppercase tracking-wider text-[var(--accent-ink)]"
        >
          {saving ? "…" : `Use ${passName} Pass & Publish`}
        </button>
      </div>
    );
  }

  const tierObj = PRICING_TIERS.find((t) => t.id === selectedTier) ?? PRICING_TIERS[1];

  return (
    <>
      <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/60 p-4 text-xs">
        <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const active = selectedTier === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTier(tier.id)}
                className={`min-w-0 cursor-pointer rounded-xl border px-3 py-2 text-left transition-colors ${
                  active ? "border-[var(--accent)] bg-[var(--surface)] text-[var(--ink)]" : "border-[var(--border)] text-[var(--ink-muted)]"
                }`}
              >
                <div className="font-semibold">{tier.name}</div>
                <div className="mt-0.5 text-[11px] font-bold text-[var(--accent)]">€{tier.priceEur}</div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={() => setModalTier(tierObj)}
          className="w-full cursor-pointer rounded-full bg-[var(--accent)] px-5 py-2.5 font-semibold uppercase tracking-wider text-[var(--accent-ink)] transition-opacity hover:opacity-92"
        >
          Unlock {tierObj.name} Pass (€{tierObj.priceEur}) & Publish
        </button>
        {selectedTier === "essential" && hasSecondaryLocale && (
          <p className="text-[11px] text-amber-600 dark:text-amber-400">
            Note: Essential is single-language; choosing Signature or Royal keeps your bilingual guest switcher.
          </p>
        )}
      </div>

      {modalTier && (
        <CheckoutUpsellModal
          tier={modalTier}
          locale={locale}
          upsellCopy={getUpsellCopy(locale)}
          ctaLabel={`Unlock ${modalTier.name} Pass`}
          templateSlug={templateSlug}
          invitationId={invitationId ?? undefined}
          onResolveInvitationId={onSaveBeforeCheckout}
          onClose={() => setModalTier(null)}
        />
      )}
    </>
  );
}
