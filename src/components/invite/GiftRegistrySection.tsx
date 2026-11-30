// Needs clipboard state for one-tap IBAN copying
"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Gift } from "lucide-react";
import type { Locale } from "@/lib/localeCatalog";
import { getUpsellCopy } from "@/translations/upsellCopy";
import type { InvitationPalette } from "@/types/invite.types";
import type { GiftRegistryConfig } from "@/types/upsell.types";

interface GiftRegistrySectionProps {
  registry: GiftRegistryConfig;
  locale: Locale;
  palette: InvitationPalette;
}

export default function GiftRegistrySection({ registry, locale, palette }: GiftRegistrySectionProps) {
  const [copied, setCopied] = useState(false);
  if (!registry.enabled) return null;

  const copy = getUpsellCopy(locale).guestModules;

  async function copyIban() {
    if (!registry.iban) return;
    await navigator.clipboard?.writeText(registry.iban).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div
      className="mx-auto mt-6 max-w-xl rounded-[1.75rem] border p-6 text-center"
      style={{ backgroundColor: palette.surface, borderColor: palette.border, color: palette.ink }}
    >
      <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.28em]" style={{ color: palette.accent }}>
        <Gift className="h-3 w-3" /> {copy.giftEyebrow}
      </p>
      {registry.title && <h2 className="font-editorial mt-1.5 text-2xl font-semibold">{registry.title}</h2>}
      {registry.message && <p className="mt-2 text-xs leading-relaxed opacity-80">{registry.message}</p>}

      {registry.iban && (
        <div className="mt-4 rounded-2xl border px-4 py-3 text-xs" style={{ borderColor: `${palette.accent}44` }}>
          {registry.accountHolder && <p className="font-semibold">{registry.accountHolder}</p>}
          <p className="mt-1 font-mono text-[11px] tracking-wider opacity-85">{registry.iban}</p>
          <button
            type="button"
            onClick={() => void copyIban()}
            className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1 text-[11px] font-semibold"
            style={{ borderColor: palette.border }}
          >
            {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? copy.giftCopied : copy.giftCopyIban}</span>
          </button>
        </div>
      )}

      {(registry.paypalUrl || registry.wishlistUrl) && (
        <div className="mt-4 flex flex-wrap justify-center gap-2.5 text-xs">
          {registry.paypalUrl && (
            <a
              href={registry.paypalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-semibold text-white"
              style={{ backgroundColor: palette.accent }}
            >
              <span>{copy.giftPaypal}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
          {registry.wishlistUrl && (
            <a
              href={registry.wishlistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-semibold"
              style={{ borderColor: palette.border }}
            >
              <span>{copy.giftWishlist}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}
