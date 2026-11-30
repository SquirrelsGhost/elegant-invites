// Needs fetch + redirect state and magnetic foil hover for Stripe Checkout
"use client";

import { useState } from "react";
import MagneticPillLink from "@/components/motion/MagneticPillLink";
import type { PricingTierId } from "@/types/invite.types";
import type { AddonId } from "@/types/upsell.types";

interface CheckoutPassButtonProps {
  tierId: PricingTierId;
  templateSlug?: string;
  invitationId?: string;
  addons?: readonly AddonId[];
  totalPriceEur?: number;
  label: string;
  highlight?: boolean;
}

export default function CheckoutPassButton({
  tierId,
  templateSlug,
  invitationId,
  addons,
  totalPriceEur,
  label,
  highlight = false,
}: CheckoutPassButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          checkoutMode: "pass",
          tierId,
          templateSlug,
          invitationId,
          ...(addons && addons.length > 0 ? { addons } : {}),
        }),
      });
      const json = (await res.json()) as { success?: boolean; data?: { url?: string }; error?: string };
      if (json.success && json.data?.url) {
        window.location.href = json.data.url;
        return;
      }
      setError(json.error ?? "Checkout unavailable in local preview.");
    } catch {
      setError("Network error while starting checkout.");
    } finally {
      setLoading(false);
    }
  }

  const buttonText = totalPriceEur && addons && addons.length > 0 ? `${label} (€${totalPriceEur})` : label;

  return (
    <div className="w-full">
      <MagneticPillLink
        type="button"
        disabled={loading}
        onClick={() => void handleCheckout()}
        variant={highlight ? "accent" : "primary"}
        className="w-full justify-between"
      >
        {loading ? "…" : buttonText}
      </MagneticPillLink>
      {error && <p className="mt-2.5 text-center text-xs text-amber-600 dark:text-amber-400">{error}</p>}
    </div>
  );
}
