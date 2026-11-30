// Needs modal dialog state, Escape listener, add-on order-bumps, consent check, and Stripe redirect
"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, Sparkles, X } from "lucide-react";
import CheckoutConsentNotice from "@/components/legal/CheckoutConsentNotice";
import type { Locale } from "@/lib/localeCatalog";
import { ADDON_CATALOG, computeAddonsTotalEur } from "@/lib/upsellCatalog";
import { getLegalUiCopy } from "@/translations/legalDocsCopy";
import type { UpsellCopy } from "@/translations/upsellCopy";
import type { PricingTier } from "@/types/invite.types";
import type { AddonId } from "@/types/upsell.types";

interface CheckoutUpsellModalProps {
  tier: PricingTier;
  locale: Locale;
  upsellCopy: UpsellCopy;
  ctaLabel: string;
  templateSlug?: string;
  invitationId?: string;
  onResolveInvitationId?: () => Promise<string | null>;
  onClose: () => void;
}

export default function CheckoutUpsellModal({
  tier,
  locale,
  upsellCopy,
  ctaLabel,
  templateSlug,
  invitationId,
  onResolveInvitationId,
  onClose,
}: CheckoutUpsellModalProps) {
  const [selectedAddons, setSelectedAddons] = useState<AddonId[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [waiveWithdrawal, setWaiveWithdrawal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ui = getLegalUiCopy(locale);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function toggleAddon(id: AddonId) {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  async function handleCheckout() {
    if (!waiveWithdrawal) {
      setError(ui.checkoutConsentError);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const resolvedInvId = invitationId ?? (onResolveInvitationId ? await onResolveInvitationId() : undefined);
      if (onResolveInvitationId && !resolvedInvId) {
        setError("Please fill in Hosts & Title before unlocking a pass.");
        return;
      }
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          checkoutMode: "pass",
          tierId: tier.id,
          templateSlug,
          ...(resolvedInvId ? { invitationId: resolvedInvId } : {}),
          waiveWithdrawal: true,
          ...(selectedAddons.length > 0 ? { addons: selectedAddons } : {}),
        }),
      });
      const json = (await res.json()) as { success?: boolean; data?: { url?: string }; error?: string };
      if (json.success && json.data?.url) {
        window.location.assign(json.data.url);
        return;
      }
      setError(json.error ?? "Checkout unavailable in local preview.");
    } catch {
      setError("Network error while starting checkout.");
    } finally {
      setLoading(false);
    }
  }

  const visibleAddons = showAll ? ADDON_CATALOG : ADDON_CATALOG.filter((a) => a.popular);
  const totalEur = tier.priceEur + computeAddonsTotalEur(selectedAddons);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              <Sparkles className="h-3 w-3" /> {upsellCopy.bumpsTitle}
            </p>
            <h3 id="checkout-modal-title" className="font-editorial text-2xl font-semibold text-[var(--ink)]">
              {tier.name} Pass · €{tier.priceEur}
            </h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="cursor-pointer rounded-full border border-[var(--border)] p-2 text-[var(--ink-muted)] hover:text-[var(--ink)]">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 overflow-y-auto px-6 py-4">
          <p className="text-xs text-[var(--ink-muted)]">{upsellCopy.bumpsSubtitle}</p>
          <div className="space-y-2">
            {visibleAddons.map((addon) => {
              const active = selectedAddons.includes(addon.id);
              const entry = upsellCopy.addons[addon.id];
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddon(addon.id)}
                  aria-pressed={active}
                  className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-2xl border p-3.5 text-left transition-colors ${
                    active ? "border-[var(--accent)] bg-[var(--accent)]/10" : "border-[var(--border)] hover:border-[var(--accent)]/60"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${active ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]" : "border-[var(--border)] text-transparent"}`}>
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <div>
                      <span className="text-xs font-semibold text-[var(--ink)]">{entry.name}</span>
                      <p className="mt-0.5 text-[11px] leading-snug text-[var(--ink-muted)]">{entry.desc}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-[var(--accent)]">+€{addon.priceEur}</span>
                </button>
              );
            })}
          </div>
          {!showAll && (
            <button type="button" onClick={() => setShowAll(true)} className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--accent)]">
              <ChevronDown className="h-3.5 w-3.5" /> +{ADDON_CATALOG.length - visibleAddons.length} more
            </button>
          )}
        </div>

        <div className="space-y-3 border-t border-[var(--border)] bg-[var(--surface)] px-6 py-4">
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
          <button
            type="button"
            disabled={loading}
            onClick={() => void handleCheckout()}
            className="w-full cursor-pointer rounded-full bg-[var(--accent)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)] transition-opacity hover:opacity-92"
          >
            {loading ? "Redirecting to Stripe…" : `${ctaLabel} · €${totalEur}`}
          </button>
        </div>
      </div>
    </div>
  );
}
