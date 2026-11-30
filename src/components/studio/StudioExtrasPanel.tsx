// Needs state for selecting locked add-ons and launching Stripe add-on checkout
"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import CheckoutConsentNotice from "@/components/legal/CheckoutConsentNotice";
import DomainAndLanguagesCard from "@/components/studio/DomainAndLanguagesCard";
import GiftRegistryEditor from "@/components/studio/GiftRegistryEditor";
import GuestSeatingEditor from "@/components/studio/GuestSeatingEditor";
import MemoryBookCard from "@/components/studio/MemoryBookCard";
import MultiEventEditor from "@/components/studio/MultiEventEditor";
import PrintSuiteCard from "@/components/studio/PrintSuiteCard";
import WhatsAppVideoCard from "@/components/studio/WhatsAppVideoCard";
import type { StudioDraftState } from "@/components/studio/studioDraftHelper";
import { ADDON_CATALOG, computeAddonsTotalEur } from "@/lib/upsellCatalog";
import type { Locale } from "@/lib/localeCatalog";
import { getLegalUiCopy } from "@/translations/legalDocsCopy";
import { getUpsellCopy } from "@/translations/upsellCopy";
import type { AddonId, InvitationExtras } from "@/types/upsell.types";

interface StudioExtrasPanelProps {
  draft: StudioDraftState;
  locale: Locale;
  unlockedAddons: readonly AddonId[];
  isAdminOrDev: boolean;
  onUpdateExtras: (patch: Partial<InvitationExtras>) => void;
  onSaveBeforeCheckout: () => Promise<string | null>;
}

export default function StudioExtrasPanel({
  draft,
  locale,
  unlockedAddons,
  isAdminOrDev,
  onUpdateExtras,
  onSaveBeforeCheckout,
}: StudioExtrasPanelProps) {
  const copy = getUpsellCopy(locale);
  const ui = getLegalUiCopy(locale);
  const [selectedToBuy, setSelectedToBuy] = useState<AddonId[]>([]);
  const [waiveWithdrawal, setWaiveWithdrawal] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const unlockedSet = new Set<AddonId>([...unlockedAddons, ...(draft.extras?.enabledAddons ?? [])]);
  const hasAddon = (id: AddonId) => isAdminOrDev || unlockedSet.has(id);
  const lockedAddons = ADDON_CATALOG.filter((a) => !hasAddon(a.id));

  function toggleBuy(id: AddonId) {
    setSelectedToBuy((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  async function handleBuyAddons() {
    if (selectedToBuy.length === 0) return;
    if (!waiveWithdrawal) {
      setError(ui.checkoutConsentError);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const invId = draft.id ?? (await onSaveBeforeCheckout());
      if (!invId) {
        setError("Save your invitation details first.");
        return;
      }
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ checkoutMode: "addons_only", invitationId: invId, addons: selectedToBuy, waiveWithdrawal: true }),
      });
      const json = (await res.json()) as { success?: boolean; data?: { url?: string }; error?: string };
      if (json.success && json.data?.url) {
        window.location.assign(json.data.url);
        return;
      }
      setError(json.error ?? "Checkout unavailable.");
    } catch {
      setError("Network error while starting add-on checkout.");
    } finally {
      setBusy(false);
    }
  }

  const totalToBuy = computeAddonsTotalEur(selectedToBuy);

  return (
    <div className="space-y-6">
      {lockedAddons.length > 0 && (
        <div className="rounded-3xl border border-[var(--accent)]/35 bg-[var(--surface)] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                <Sparkles className="h-3.5 w-3.5" /> {copy.studioExtras.unlockHeading}
              </p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">{copy.studioExtras.unlockSubheading}</p>
            </div>
            {selectedToBuy.length > 0 && (
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleBuyAddons()}
                className="cursor-pointer rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-semibold text-[var(--accent-ink)]"
              >
                {busy ? "…" : `${copy.studioExtras.unlockCtaPrefix} (€${totalToBuy})`}
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {lockedAddons.map((a) => {
              const active = selectedToBuy.includes(a.id);
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => toggleBuy(a.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active ? "border-[var(--accent)] bg-[var(--accent)]/12 text-[var(--ink)]" : "border-[var(--border)] text-[var(--ink-muted)]"
                  }`}
                >
                  {active && <Check className="h-3 w-3 text-[var(--accent)]" />}
                  <span>{copy.addons[a.id].name} (+€{a.priceEur})</span>
                </button>
              );
            })}
          </div>
          {selectedToBuy.length > 0 && (
            <div className="mt-4">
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
            </div>
          )}
          {selectedToBuy.length === 0 && error && <p className="mt-2 text-xs text-amber-600">{error}</p>}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <WhatsAppVideoCard draft={draft} unlocked={hasAddon("whatsapp-video")} copy={copy} />
        <PrintSuiteCard draft={draft} unlocked={hasAddon("print-suite")} copy={copy} />
        <MemoryBookCard draft={draft} unlocked={hasAddon("forever-archive")} copy={copy} />
      </div>

      <MultiEventEditor
        items={draft.extras?.subEvents ?? []}
        unlocked={hasAddon("multi-event")}
        copy={copy}
        onChange={(subEvents) => onUpdateExtras({ subEvents })}
      />

      <GuestSeatingEditor
        slug={draft.slug}
        guests={draft.extras?.guestList ?? []}
        seatingEnabled={Boolean(draft.extras?.seatingLookupEnabled)}
        unlocked={hasAddon("seating-vip")}
        copy={copy}
        onChange={(guestList, seatingLookupEnabled) => onUpdateExtras({ guestList, seatingLookupEnabled })}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <GiftRegistryEditor
          value={draft.extras?.giftRegistry}
          unlocked={hasAddon("gift-registry")}
          copy={copy}
          onChange={(giftRegistry) => onUpdateExtras({ giftRegistry })}
        />
        <DomainAndLanguagesCard
          primaryLocale={draft.locale}
          secondaryLocale={draft.secondaryLocale}
          extraLocales={draft.extras?.extraLocales ?? []}
          customDomain={draft.extras?.customDomain ?? ""}
          extraLangUnlocked={hasAddon("extra-languages")}
          domainUnlocked={hasAddon("custom-domain")}
          copy={copy}
          onUpdate={(extraLocales, customDomain) => onUpdateExtras({ extraLocales, customDomain })}
        />
      </div>

      <p className="text-center text-xs text-[var(--ink-muted)]">{copy.studioExtras.saveHint}</p>
    </div>
  );
}
