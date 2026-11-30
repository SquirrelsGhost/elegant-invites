import type {
  AddonDefinition,
  AddonId,
  AgencyPackDefinition,
  BespokePackageDefinition,
  BespokePackageId,
} from "@/types/upsell.types";

export const ADDON_CATALOG: readonly AddonDefinition[] = [
  { id: "multi-event", priceEur: 29, popular: true },
  { id: "whatsapp-video", priceEur: 25, popular: true },
  { id: "print-suite", priceEur: 19, popular: true },
  { id: "seating-vip", priceEur: 29, popular: true },
  { id: "gift-registry", priceEur: 12 },
  { id: "extra-languages", priceEur: 12 },
  { id: "custom-domain", priceEur: 49, requiresFulfillment: true },
  { id: "done-for-you", priceEur: 59, popular: true, requiresFulfillment: true },
  { id: "express-6h", priceEur: 39, requiresFulfillment: true },
  { id: "forever-archive", priceEur: 29 },
] as const;

export const CHECKOUT_BUMP_IDS: readonly AddonId[] = [
  "multi-event",
  "whatsapp-video",
  "print-suite",
  "seating-vip",
  "gift-registry",
  "done-for-you",
  "express-6h",
  "custom-domain",
  "extra-languages",
  "forever-archive",
] as const;

export const BESPOKE_PACKAGES: readonly BespokePackageDefinition[] = [
  { id: "done-for-you-setup", priceEur: 59, startingFrom: false, instantCheckout: true },
  { id: "custom-motion-video", priceEur: 129, startingFrom: false, instantCheckout: true },
  { id: "bespoke-design", priceEur: 199, startingFrom: true, instantCheckout: false, featured: true },
  { id: "vip-concierge", priceEur: 390, startingFrom: true, instantCheckout: false },
] as const;

export const AGENCY_ROYAL_PACK: AgencyPackDefinition = {
  id: "agency-10-pack",
  credits: 10,
  priceEur: 390,
  regularPriceEur: 790,
};

const ADDON_MAP: ReadonlyMap<string, AddonDefinition> = new Map(ADDON_CATALOG.map((item) => [item.id, item]));

export function getAddonById(id: string | undefined | null): AddonDefinition | null {
  if (!id) return null;
  return ADDON_MAP.get(id.trim().toLowerCase()) ?? null;
}

export function normalizeAddonIds(raw: unknown): AddonId[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<AddonId>();
  for (const item of raw) {
    if (typeof item !== "string") continue;
    const def = getAddonById(item);
    if (def) seen.add(def.id);
  }
  return [...seen];
}

export function computeAddonsTotalEur(ids: readonly AddonId[]): number {
  let total = 0;
  for (const id of ids) {
    const def = ADDON_MAP.get(id);
    if (def) total += def.priceEur;
  }
  return total;
}

export function getBespokePackageById(id: string | undefined | null): BespokePackageDefinition | null {
  if (!id) return null;
  const clean = id.trim().toLowerCase();
  return BESPOKE_PACKAGES.find((pkg) => pkg.id === clean) ?? null;
}

const VALID_BESPOKE_REQUEST_IDS = new Set<BespokePackageId>([
  "done-for-you-setup",
  "custom-motion-video",
  "bespoke-design",
  "vip-concierge",
  "partner-agency",
  "custom-domain",
]);

export function isValidBespokePackageId(raw: string | undefined | null): raw is BespokePackageId {
  if (!raw) return false;
  return VALID_BESPOKE_REQUEST_IDS.has(raw.trim().toLowerCase() as BespokePackageId);
}

export function addonRequiresFulfillment(id: AddonId): boolean {
  return Boolean(ADDON_MAP.get(id)?.requiresFulfillment);
}
