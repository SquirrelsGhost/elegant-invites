// Needs client fetch to initiate Stripe checkout with optional add-ons & save-draft-before-checkout flow
"use client";

import { useState } from "react";
import { Check, Crown, Sparkles } from "lucide-react";
import { PRICING_TIERS } from "@/lib/constants";
import { computeAddonsTotalEur, getAddonById } from "@/lib/upsellCatalog";
import { EN_UPSELL_COPY } from "@/translations/upsellCopy";
import type { EventPassOrder } from "@/types/billing.types";
import type { PricingTierId } from "@/types/invite.types";
import type { AddonId } from "@/types/upsell.types";

interface StudioPassBarProps {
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

const STUDIO_BUMP_IDS: readonly AddonId[] = ["multi-event", "whatsapp-video", "print-suite", "seating-vip", "done-for-you"];
const UPGRADE_OPTIONS: Record<PricingTierId, readonly { target: PricingTierId; label: string; delta: number }[]> = {
  essential: [
    { target: "signature", label: "Signature", delta: 20 },
    { target: "royal", label: "Royal", delta: 50 },
  ],
  signature: [{ target: "royal", label: "Royal", delta: 30 }],
  royal: [],
};

export default function StudioPassBar({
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
  const [selectedAddons, setSelectedAddons] = useState<AddonId[]>([]);
  const [busyTier, setBusyTier] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function toggleAddon(id: AddonId) {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  async function startCheckout(tierId: PricingTierId, includeAddons = false) {
    setBusyTier(tierId);
    setError(null);
    try {
      const resolvedId = invitationId ?? (await onSaveBeforeCheckout());
      if (!resolvedId) {
        setError("Please fill in Hosts & Title before unlocking a pass.");
        return;
      }
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          checkoutMode: "pass",
          tierId,
          templateSlug,
          invitationId: resolvedId,
          ...(includeAddons && selectedAddons.length > 0 ? { addons: selectedAddons } : {}),
        }),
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
                  onClick={() => void startCheckout(up.target)}
                  className="cursor-pointer rounded-full border border-[var(--accent)]/50 bg-[var(--surface)] px-3 py-1 font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                >
                  {busyTier === up.target ? "…" : `Upgrade to ${up.label} (+€${up.delta})`}
                </button>
              ))}
            </div>
          )}
        </div>
        {error && <p className="text-red-600 dark:text-red-400">{error}</p>}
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

  const tierObj = PRICING_TIERS.find((t) => t.id === selectedTier);
  const totalEur = (tierObj?.priceEur ?? 49) + computeAddonsTotalEur(selectedAddons);

  return (
    <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/60 p-4 text-xs">
      <div className="grid grid-cols-3 gap-2">
        {PRICING_TIERS.map((tier) => {
          const active = selectedTier === tier.id;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setSelectedTier(tier.id)}
              className={`cursor-pointer rounded-xl border px-3 py-2 text-left transition-colors ${
                active ? "border-[var(--accent)] bg-[var(--surface)] text-[var(--ink)]" : "border-[var(--border)] text-[var(--ink-muted)]"
              }`}
            >
              <div className="font-semibold">{tier.name}</div>
              <div className="mt-0.5 text-[11px] font-bold text-[var(--accent)]">€{tier.priceEur}</div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {STUDIO_BUMP_IDS.map((id) => {
          const def = getAddonById(id);
          const active = selectedAddons.includes(id);
          if (!def) return null;
          return (
            <button
              key={id}
              type="button"
              onClick={() => toggleAddon(id)}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                active ? "border-[var(--accent)] bg-[var(--accent)]/12 text-[var(--ink)]" : "border-[var(--border)] text-[var(--ink-muted)]"
              }`}
            >
              {active && <Check className="h-3 w-3 text-[var(--accent)]" />}
              <span>{EN_UPSELL_COPY.addons[id].name} (+€{def.priceEur})</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={busyTier !== null || saving}
        onClick={() => void startCheckout(selectedTier, true)}
        className="w-full cursor-pointer rounded-full bg-[var(--accent)] px-5 py-2.5 font-semibold uppercase tracking-wider text-[var(--accent-ink)] transition-opacity hover:opacity-92"
      >
        {busyTier ? "Redirecting to Stripe…" : `Unlock ${tierObj?.name} Pass (€${totalEur}) & Publish`}
      </button>
      {selectedTier === "essential" && hasSecondaryLocale && (
        <p className="text-[11px] text-amber-600 dark:text-amber-400">
          Note: Essential is single-language; choosing Signature or Royal keeps your bilingual guest switcher.
        </p>
      )}
      {error && <p className="text-center text-amber-600 dark:text-amber-400">{error}</p>}
    </div>
  );
}
