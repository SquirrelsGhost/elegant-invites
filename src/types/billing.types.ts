import type { PricingTierId } from "@/types/invite.types";
import type { AddonId, OrderKind } from "@/types/upsell.types";

export type OrderStatus = "paid" | "refunded" | "upgraded";

export interface EventPassOrder {
  orderId: string;
  userId: string | null;
  canonicalEmail: string | null;
  customerEmail: string | null;
  tier: PricingTierId;
  orderKind: OrderKind;
  addons: AddonId[];
  templateSlug: string | null;
  invitationId: string | null;
  paymentIntentId: string | null;
  invoiceUrl: string | null;
  upgradedFromOrderId: string | null;
  amountCents: number;
  currency: string;
  status: OrderStatus;
  createdAt: string;
}

export interface RecordPaidOrderInput {
  orderId: string;
  userId: string | null;
  canonicalEmail: string | null;
  customerEmail: string | null;
  tier: PricingTierId;
  orderKind?: OrderKind;
  addons?: AddonId[];
  templateSlug: string | null;
  invitationId: string | null;
  paymentIntentId: string | null;
  invoiceUrl: string | null;
  upgradedFromOrderId: string | null;
  amountCents: number;
}
