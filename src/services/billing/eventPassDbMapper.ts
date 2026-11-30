import type { Pool } from "pg";
import { ensureTableReady } from "@/db/ensureTableReady";
import { getPricingTier } from "@/lib/constants";
import { normalizeAddonIds } from "@/lib/upsellCatalog";
import type { LocalOrderRecord } from "@/services/sicherheit/localDevJsonStore";
import type { EventPassOrder, OrderStatus } from "@/types/billing.types";
import type { PricingTierId } from "@/types/invite.types";
import type { Permission } from "@/types/permissions.types";
import type { AddonId, OrderKind } from "@/types/upsell.types";

export interface OrderRow {
  order_id: string;
  user_id: string | null;
  canonical_email: string | null;
  customer_email: string | null;
  tier: string;
  order_kind: string | null;
  addons_json: AddonId[] | string | null;
  template_slug: string | null;
  invitation_id: string | null;
  stripe_payment_intent_id: string | null;
  invoice_url: string | null;
  upgraded_from_order_id: string | null;
  amount_cents: number;
  currency: string;
  status: string;
  created_at: Date;
}

export const TIER_RANK: Record<PricingTierId, number> = {
  essential: 1,
  signature: 2,
  royal: 3,
};

export function normalizeTierId(raw: string | undefined | null): PricingTierId {
  return raw === "royal" || raw === "signature" ? raw : "essential";
}

export function normalizeOrderStatus(raw: string | undefined | null): OrderStatus {
  return raw === "refunded" || raw === "upgraded" ? raw : "paid";
}

export function normalizeOrderKind(raw: string | undefined | null): OrderKind {
  return raw === "addon" || raw === "agency_pack" || raw === "bespoke" ? raw : "pass";
}

export function parseAddonsJson(raw: unknown): AddonId[] {
  if (Array.isArray(raw)) return normalizeAddonIds(raw);
  if (typeof raw === "string" && raw.startsWith("[")) {
    try {
      return normalizeAddonIds(JSON.parse(raw));
    } catch {
      return [];
    }
  }
  return [];
}

export function computeTierUpgradeDeltaEur(fromTier: PricingTierId, toTier: PricingTierId): number | null {
  if (TIER_RANK[toTier] <= TIER_RANK[fromTier]) return null;
  const fromDef = getPricingTier(fromTier);
  const toDef = getPricingTier(toTier);
  if (!fromDef || !toDef) return null;
  const delta = toDef.priceEur - fromDef.priceEur;
  return delta > 0 ? delta : null;
}

export function permissionsForTiers(tiers: readonly PricingTierId[]): Permission[] {
  const perms = new Set<Permission>(["invites:create"]);
  for (const tier of tiers) {
    perms.add("invites:rsvp");
    if (tier === "signature" || tier === "royal") perms.add("invites:photos");
    if (tier === "royal") perms.add("invites:pro");
  }
  return [...perms];
}

const ORDERS_SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS ei_orders (
    order_id TEXT PRIMARY KEY,
    user_id TEXT,
    canonical_email TEXT,
    customer_email TEXT,
    tier TEXT NOT NULL,
    order_kind TEXT NOT NULL DEFAULT 'pass',
    addons_json JSONB NOT NULL DEFAULT '[]'::jsonb,
    template_slug TEXT,
    invitation_id TEXT,
    stripe_payment_intent_id TEXT,
    invoice_url TEXT,
    upgraded_from_order_id TEXT,
    amount_cents INTEGER NOT NULL,
    currency TEXT NOT NULL DEFAULT 'eur',
    status TEXT NOT NULL DEFAULT 'paid',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  );
  ALTER TABLE ei_orders ADD COLUMN IF NOT EXISTS order_kind TEXT NOT NULL DEFAULT 'pass';
  ALTER TABLE ei_orders ADD COLUMN IF NOT EXISTS addons_json JSONB NOT NULL DEFAULT '[]'::jsonb;
  ALTER TABLE ei_orders ADD COLUMN IF NOT EXISTS invitation_id TEXT;
  ALTER TABLE ei_orders ADD COLUMN IF NOT EXISTS stripe_payment_intent_id TEXT;
  ALTER TABLE ei_orders ADD COLUMN IF NOT EXISTS invoice_url TEXT;
  ALTER TABLE ei_orders ADD COLUMN IF NOT EXISTS upgraded_from_order_id TEXT;
  CREATE INDEX IF NOT EXISTS idx_ei_orders_email ON ei_orders (canonical_email);
  CREATE INDEX IF NOT EXISTS idx_ei_orders_user ON ei_orders (user_id);
  CREATE INDEX IF NOT EXISTS idx_ei_orders_invitation ON ei_orders (invitation_id);
  CREATE INDEX IF NOT EXISTS idx_ei_orders_pi ON ei_orders (stripe_payment_intent_id);
`;

let ordersTableReady: Promise<void> | null = null;
export function ensureOrdersTable(pool: Pool): Promise<void> {
  ordersTableReady ??= ensureTableReady(pool, "ei_orders", ORDERS_SCHEMA_SQL).catch((e) => {
    ordersTableReady = null;
    throw e;
  });
  return ordersTableReady;
}

export function mapOrderRow(r: OrderRow): EventPassOrder {
  return {
    orderId: r.order_id,
    userId: r.user_id,
    canonicalEmail: r.canonical_email,
    customerEmail: r.customer_email,
    tier: normalizeTierId(r.tier),
    orderKind: normalizeOrderKind(r.order_kind),
    addons: parseAddonsJson(r.addons_json),
    templateSlug: r.template_slug,
    invitationId: r.invitation_id,
    paymentIntentId: r.stripe_payment_intent_id,
    invoiceUrl: r.invoice_url,
    upgradedFromOrderId: r.upgraded_from_order_id,
    amountCents: r.amount_cents,
    currency: r.currency || "eur",
    status: normalizeOrderStatus(r.status),
    createdAt: r.created_at.toISOString(),
  };
}

export function mapLocalOrder(r: LocalOrderRecord): EventPassOrder {
  return {
    orderId: r.orderId,
    userId: r.userId,
    canonicalEmail: r.canonicalEmail,
    customerEmail: r.customerEmail,
    tier: normalizeTierId(r.tier),
    orderKind: normalizeOrderKind(r.orderKind),
    addons: normalizeAddonIds(r.addons),
    templateSlug: r.templateSlug,
    invitationId: r.invitationId ?? null,
    paymentIntentId: r.paymentIntentId ?? null,
    invoiceUrl: r.invoiceUrl ?? null,
    upgradedFromOrderId: r.upgradedFromOrderId ?? null,
    amountCents: r.amountCents,
    currency: r.currency || "eur",
    status: normalizeOrderStatus(r.status),
    createdAt: r.createdAt,
  };
}

export function toLocalOrderRecord(o: EventPassOrder): LocalOrderRecord {
  return { ...o };
}
