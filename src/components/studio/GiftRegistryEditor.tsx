// Needs interactive form inputs for the gift & honeymoon registry configuration
"use client";

import { Gift } from "lucide-react";
import type { UpsellCopy } from "@/translations/upsellCopy";
import type { GiftRegistryConfig } from "@/types/upsell.types";

interface GiftRegistryEditorProps {
  value: GiftRegistryConfig | undefined;
  unlocked: boolean;
  copy: UpsellCopy;
  onChange: (next: GiftRegistryConfig) => void;
}

const INPUT_CLS = "w-full rounded-xl border border-[var(--border)] bg-transparent px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]";

const DEFAULT_GIFT: GiftRegistryConfig = {
  enabled: false,
  title: "Honeymoon Fund & Wishes",
  message: "Your presence is the greatest gift — for those who asked, here is our honeymoon registry.",
  iban: "",
  accountHolder: "",
  paypalUrl: "",
  wishlistUrl: "",
};

export default function GiftRegistryEditor({ value, unlocked, copy, onChange }: GiftRegistryEditorProps) {
  const cfg = value ?? DEFAULT_GIFT;
  const addonCopy = copy.addons["gift-registry"];
  const update = (patch: Partial<GiftRegistryConfig>) => onChange({ ...cfg, ...patch });

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]">
          <Gift className="h-4 w-4 text-[var(--accent)]" /> {addonCopy.name}
        </span>
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
            {unlocked ? copy.studioExtras.unlockedBadge : "+€12"}
          </span>
          <label className="flex items-center gap-1.5 text-xs font-medium text-[var(--ink)]">
            <input type="checkbox" checked={cfg.enabled} onChange={(e) => update({ enabled: e.target.checked })} />
            <span>Active</span>
          </label>
        </div>
      </div>
      <p className="mt-1 text-xs text-[var(--ink-muted)]">{addonCopy.desc}</p>

      {cfg.enabled && (
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          <input value={cfg.title} onChange={(e) => update({ title: e.target.value })} placeholder="Section Title" className={INPUT_CLS} />
          <input value={cfg.accountHolder} onChange={(e) => update({ accountHolder: e.target.value })} placeholder="Account Holder Name" className={INPUT_CLS} />
          <input value={cfg.iban} onChange={(e) => update({ iban: e.target.value })} placeholder="DE89 3704 … (IBAN)" className={INPUT_CLS} />
          <input value={cfg.paypalUrl} onChange={(e) => update({ paypalUrl: e.target.value })} placeholder="https://paypal.me/..." className={INPUT_CLS} />
          <input value={cfg.wishlistUrl} onChange={(e) => update({ wishlistUrl: e.target.value })} placeholder="https://wishlist-url..." className={`${INPUT_CLS} sm:col-span-2`} />
          <textarea rows={2} value={cfg.message} onChange={(e) => update({ message: e.target.value })} placeholder="Short note for guests" className={`${INPUT_CLS} sm:col-span-2`} />
        </div>
      )}
    </div>
  );
}
