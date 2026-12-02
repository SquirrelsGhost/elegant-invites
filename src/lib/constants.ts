import type { PricingTier, PricingTierId } from "@/types/invite.types";

export const BRAND_NAME = "Elegant Invites";
export const BRAND_TAGLINE = "Bespoke Digital Invitations, Live RSVP & Guest Photo Wall";
export const SUPPORT_EMAIL = "contact@pycie.com";
export const PYCIE_URL = "https://pycie.com";
export const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://elegant-invites.com").replace(/\/$/, "");

export const PUBLIC_SITEMAP_PATHS = [
  "/",
  "/templates",
  "/blog",
  "/pricing",
  "/legal",
  "/privacy",
  "/terms",
  "/withdrawal",
] as const;

export const TEMPLATE_SLUGS = [
  "velvet-champagne-wedding",
  "istanbul-imperial-sunnet",
  "amalfi-botanical-wedding",
  "obsidian-gold-engagement",
  "atelier-minimal-wedding",
  "soiree-noir-vip",
  "bosphorus-kina-ruby",
  "desert-pearl-wedding",
  "zumrut-bohca-kina",
  "gul-bahcesi-kina",
  "terracotta-henna-kina",
  "sehzade-ferman-sunnet",
  "cappadocia-dawn-sunnet",
  "hayal-perdesi-sunnet",
  "alhambra-sapphire-wedding",
  "peony-aquarelle-wedding",
  "opaline-aura-wedding",
] as const;

export const PRICING_TIERS: readonly PricingTier[] = [
  {
    id: "essential",
    name: "Essential",
    priceEur: 29,
    whiteLabel: false,
    photoLimit: 0,
  },
  {
    id: "signature",
    name: "Signature",
    priceEur: 49,
    badge: "Most Popular",
    whiteLabel: false,
    photoLimit: 500,
  },
  {
    id: "royal",
    name: "Royal",
    priceEur: 79,
    badge: "White-Label",
    whiteLabel: true,
    photoLimit: "unlimited",
  },
] as const;

export function getPricingTier(id: string | undefined | null): PricingTier | null {
  if (!id) return null;
  const normalized = id.trim().toLowerCase() as PricingTierId;
  return PRICING_TIERS.find((tier) => tier.id === normalized) ?? null;
}
