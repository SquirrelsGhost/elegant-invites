// Needs interactive multi-select state for checkout order-bump add-ons
"use client";

import { Check, Sparkles } from "lucide-react";
import { ADDON_CATALOG, computeAddonsTotalEur } from "@/lib/upsellCatalog";
import type { UpsellCopy } from "@/translations/upsellCopy";
import type { AddonId } from "@/types/upsell.types";

interface AddonBumpSelectorProps {
  selectedAddons: readonly AddonId[];
  copy: UpsellCopy;
  onToggle: (id: AddonId) => void;
}

export default function AddonBumpSelector({ selectedAddons, copy, onToggle }: AddonBumpSelectorProps) {
  const totalEur = computeAddonsTotalEur(selectedAddons);

  return (
    <div className="mt-12 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/80 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            <Sparkles className="h-3.5 w-3.5" /> {copy.bumpsTitle}
          </p>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">{copy.bumpsSubtitle}</p>
        </div>
        {selectedAddons.length > 0 && (
          <span className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/12 px-4 py-1.5 text-xs font-semibold text-[var(--ink)]">
            {copy.bumpsSelectedLabel}: {selectedAddons.length} (+€{totalEur})
          </span>
        )}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {ADDON_CATALOG.map((addon) => {
          const active = selectedAddons.includes(addon.id);
          const entry = copy.addons[addon.id];
          return (
            <button
              key={addon.id}
              type="button"
              onClick={() => onToggle(addon.id)}
              aria-pressed={active}
              className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent)]/10 shadow-xs"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]/60"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--ink)]">{entry.name}</span>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "border-[var(--border)] text-transparent"
                    }`}
                  >
                    <Check className="h-3 w-3" />
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--ink-muted)]">{entry.desc}</p>
              </div>

              <div className="mt-3 flex items-center justify-between pt-2">
                <span className="text-xs font-bold text-[var(--accent)]">+€{addon.priceEur}</span>
                {entry.badge && (
                  <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    {entry.badge}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
