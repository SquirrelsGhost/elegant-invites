import { createHmac, timingSafeEqual } from "node:crypto";
import { getPricingTier } from "@/lib/constants";
import { canonicalizeEmail } from "@/lib/sicherheit/canonicalEmail";
import { normalizeAddonIds } from "@/lib/upsellCatalog";
import { permissionsForTiers } from "@/services/billing/eventPassDbMapper";
import { EventPassStore } from "@/services/billing/EventPassStore";
import { retrieveStripeCheckoutSession, retrieveStripeInvoiceUrl, type StripeSessionResponse } from "@/services/billing/StripeCheckoutService";
import {
  createFulfillmentTicketsForAddons,
  fulfillAddonsOnlyOrder,
  fulfillAgencyPackOrder,
  fulfillBespokeOrder,
} from "@/services/billing/upsellFulfillment";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { MailService } from "@/services/mail/MailService";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";

const WEBHOOK_TOLERANCE_SEC = 300;

interface StripeChargeRefundObject {
  id?: string;
  payment_intent?: string | { id?: string } | null;
  metadata?: Record<string, string>;
}

interface StripeWebhookEvent {
  id?: string;
  type?: string;
  livemode?: boolean;
  data?: { object?: StripeSessionResponse & StripeChargeRefundObject };
}

export function verifyStripeWebhookSignature(
  rawBody: string,
  sigHeader: string,
  webhookSecret: string,
  nowSec = Math.floor(Date.now() / 1000),
): boolean {
  if (!sigHeader || !webhookSecret) return false;
  let timestamp = 0;
  const v1Sigs: string[] = [];
  for (const part of sigHeader.split(",")) {
    const eq = part.indexOf("=");
    if (eq <= 0) continue;
    const k = part.slice(0, eq).trim();
    const v = part.slice(eq + 1).trim();
    if (k === "t" && /^\d+$/.test(v)) timestamp = Number(v);
    else if (k === "v1" && /^[a-fA-F0-9]{64}$/.test(v)) v1Sigs.push(v);
  }
  if (!timestamp || v1Sigs.length === 0 || Math.abs(nowSec - timestamp) > WEBHOOK_TOLERANCE_SEC) return false;

  const expected = createHmac("sha256", webhookSecret).update(`${timestamp}.${rawBody}`, "utf8").digest();
  return v1Sigs.some((hex) => {
    const candidate = Buffer.from(hex, "hex");
    return candidate.length === expected.length && timingSafeEqual(candidate, expected);
  });
}

function extractPaymentIntentId(pi: StripeSessionResponse["payment_intent"]): string | null {
  if (!pi) return null;
  if (typeof pi === "string") return pi.trim() || null;
  return typeof pi.id === "string" ? pi.id.trim() || null : null;
}

function extractInvoiceUrl(inv: StripeSessionResponse["invoice"]): string | null {
  if (!inv || typeof inv === "string") return null;
  return typeof inv.hosted_invoice_url === "string" && inv.hosted_invoice_url.startsWith("https://")
    ? inv.hosted_invoice_url
    : null;
}

export async function fulfillStripeCheckoutSession(obj: StripeSessionResponse): Promise<{
  fulfilled: boolean;
  action: string;
  userId: string | null;
}> {
  if (obj.metadata?.project !== "elegant-invites") {
    return { fulfilled: false, action: "ignored_other_project", userId: null };
  }
  if (obj.payment_status !== "paid" || !obj.id) {
    return { fulfilled: false, action: "awaiting_async_payment", userId: null };
  }

  const checkoutMode = obj.metadata?.checkout_mode?.trim() || "pass";
  const addons = normalizeAddonIds((obj.metadata?.addons ?? "").split(",").filter(Boolean));
  const rawEmail = obj.customer_details?.email?.trim() || obj.customer_email?.trim() || null;
  const customerEmail = rawEmail ? rawEmail.toLowerCase() : null;
  const canonical = rawEmail ? canonicalizeEmail(rawEmail) : null;
  let userId = obj.metadata?.user_id?.trim() || null;
  if (!userId && canonical) {
    const matched = await CustomerAccountStore.findByCanonicalEmail(canonical);
    if (matched) userId = matched.id;
  }

  const rawInvId = obj.metadata?.invitationId?.trim() || "";
  const invitationId = /^inv_[a-f0-9]{16}$/.test(rawInvId) ? rawInvId : null;
  let invoiceUrl = extractInvoiceUrl(obj.invoice);
  if (!invoiceUrl && typeof obj.invoice === "string" && obj.invoice.startsWith("in_")) {
    invoiceUrl = await retrieveStripeInvoiceUrl(obj.invoice);
  }
  const paymentIntentId = extractPaymentIntentId(obj.payment_intent);
  const amountCents = typeof obj.amount_total === "number" ? obj.amount_total : 0;
  const ctx = {
    orderId: obj.id,
    userId,
    canonical,
    customerEmail,
    paymentIntentId,
    invoiceUrl,
    amountCents,
    invitationId,
    templateSlug: obj.metadata?.templateSlug?.trim() || null,
    addons,
  };

  if (checkoutMode === "agency_pack") {
    const { inserted } = await fulfillAgencyPackOrder(ctx);
    if (inserted && customerEmail) {
      await MailService.sendOrderReceipt({ to: customerEmail, tierName: "Partner 10× Royal Pack", amountEur: Math.round(amountCents / 100), invoiceUrl });
    }
    return { fulfilled: true, action: "fulfilled_agency_pack", userId };
  }

  if (checkoutMode === "addons_only") {
    const { inserted } = await fulfillAddonsOnlyOrder(ctx);
    if (inserted && customerEmail) {
      await MailService.sendOrderReceipt({ to: customerEmail, tierName: `Atelier Add-Ons (${addons.length})`, amountEur: Math.round(amountCents / 100), invoiceUrl });
    }
    return { fulfilled: true, action: "fulfilled_addons_order", userId };
  }

  if (checkoutMode === "bespoke_package") {
    const { inserted } = await fulfillBespokeOrder(ctx, obj.metadata?.bespoke_package, obj.metadata?.request_id);
    if (inserted && customerEmail) {
      await MailService.sendOrderReceipt({ to: customerEmail, tierName: "Bespoke Atelier Service", amountEur: Math.round(amountCents / 100), invoiceUrl });
    }
    return { fulfilled: true, action: "fulfilled_bespoke_order", userId };
  }

  const tier = getPricingTier(obj.metadata?.tier);
  if (!tier) return { fulfilled: false, action: "ignored_invalid_tier", userId: null };

  const upgradeFromOrderId = obj.metadata?.upgrade_from_order_id?.trim() || null;
  const { inserted } = await EventPassStore.recordPaidOrder({
    orderId: obj.id,
    userId,
    canonicalEmail: canonical,
    customerEmail,
    tier: tier.id,
    orderKind: "pass",
    addons,
    templateSlug: ctx.templateSlug,
    invitationId: null,
    paymentIntentId,
    invoiceUrl,
    upgradedFromOrderId: upgradeFromOrderId,
    amountCents: amountCents || tier.priceEur * 100,
  });

  if (userId) {
    await CustomerAccountStore.grantPermissions(userId, permissionsForTiers([tier.id]));
    if (invitationId) {
      const bound = upgradeFromOrderId
        ? await EventPassStore.applyUpgradeOrder(obj.id, userId, invitationId, upgradeFromOrderId)
        : await EventPassStore.bindOrderToInvitation(obj.id, userId, invitationId);
      if (bound) {
        await InvitationStore.publishByIdForOwner(invitationId, userId, tier.id);
        await InvitationStore.mergeEnabledAddons(invitationId, userId, addons);
      }
    }
  }
  if (inserted) await createFulfillmentTicketsForAddons(ctx);
  if (inserted && customerEmail) {
    await MailService.sendOrderReceipt({
      to: customerEmail,
      tierName: tier.name,
      amountEur: Math.round((amountCents || tier.priceEur * 100) / 100),
      invoiceUrl,
    });
  }
  return { fulfilled: true, action: "fulfilled_invite_order", userId };
}

export async function processStripeWebhookEvent(
  rawBody: string,
  sigHeader: string,
  nowSec = Math.floor(Date.now() / 1000),
): Promise<{ ok: true; action: string } | { ok: false; error: string; status: number }> {
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim() ?? "";
  if (!secret.startsWith("whsec_") || secret.length < 24) return { ok: false, error: "Webhook endpoint is not configured.", status: 503 };
  if (!verifyStripeWebhookSignature(rawBody, sigHeader, secret, nowSec)) return { ok: false, error: "Invalid Stripe webhook signature.", status: 400 };

  let event: StripeWebhookEvent;
  try {
    event = JSON.parse(rawBody) as StripeWebhookEvent;
  } catch {
    return { ok: false, error: "Malformed webhook JSON payload.", status: 400 };
  }
  if (!event || typeof event !== "object" || typeof event.type !== "string") return { ok: false, error: "Invalid Stripe event envelope.", status: 400 };
  if (process.env.STRIPE_SECRET_KEY?.trim().startsWith("sk_live_") && event.livemode === false) {
    return { ok: false, error: "Test webhook event rejected in live mode.", status: 400 };
  }

  const obj = event.data?.object;
  if (!obj || typeof obj !== "object") return { ok: true, action: "ignored_empty_object" };
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const res = await fulfillStripeCheckoutSession(obj);
    return { ok: true, action: res.action };
  }
  if (event.type === "charge.refunded") {
    const pi = extractPaymentIntentId(obj.payment_intent);
    const revoked = await EventPassStore.revokeByPaymentIntentOrOrder(pi, null);
    return { ok: true, action: revoked ? "revoked_refunded_order" : "ignored_unmatched_refund" };
  }
  return { ok: true, action: "acknowledged" };
}

const CHECKOUT_SESSION_RE = /^cs_(?:test|live)_[a-zA-Z0-9]{10,120}$/;

export async function claimCheckoutSessionForUser(checkoutSessionId: unknown, userId: string): Promise<boolean> {
  if (typeof checkoutSessionId !== "string") return false;
  const cleanId = checkoutSessionId.trim();
  if (!CHECKOUT_SESSION_RE.test(cleanId)) return false;

  const direct = await EventPassStore.claimUnlinkedOrderById(cleanId, userId);
  if (direct) return true;
  const session = await retrieveStripeCheckoutSession(cleanId);
  if (!session || session.metadata?.project !== "elegant-invites" || session.payment_status !== "paid") return false;
  await fulfillStripeCheckoutSession(session);
  return Boolean(await EventPassStore.claimUnlinkedOrderById(cleanId, userId));
}
