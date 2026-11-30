import { addonRequiresFulfillment, AGENCY_ROYAL_PACK, isValidBespokePackageId } from "@/lib/upsellCatalog";
import { permissionsForTiers } from "@/services/billing/eventPassDbMapper";
import { EventPassStore } from "@/services/billing/EventPassStore";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { MailService } from "@/services/mail/MailService";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";
import { CustomRequestStore } from "@/services/upsells/CustomRequestStore";
import type { PricingTierId } from "@/types/invite.types";
import type { AddonId, BespokePackageId } from "@/types/upsell.types";

export interface FulfillmentContext {
  orderId: string;
  userId: string | null;
  canonical: string | null;
  customerEmail: string | null;
  paymentIntentId: string | null;
  invoiceUrl: string | null;
  amountCents: number;
  invitationId: string | null;
  templateSlug: string | null;
  addons: AddonId[];
}

export async function createFulfillmentTicketsForAddons(ctx: FulfillmentContext): Promise<void> {
  const needsConcierge = ctx.addons.filter(addonRequiresFulfillment);
  if (needsConcierge.length === 0) return;
  const packageId: BespokePackageId = needsConcierge.includes("custom-domain") ? "custom-domain" : "done-for-you-setup";
  const req = await CustomRequestStore.create({
    userId: ctx.userId,
    invitationId: ctx.invitationId,
    packageId,
    name: ctx.customerEmail ?? "Paid Customer",
    email: ctx.customerEmail ?? "paid-customer@elegant-invites.com",
    phone: "",
    eventType: "Paid Add-On Fulfillment",
    eventDate: "",
    guestCount: null,
    budgetEur: Math.round(ctx.amountCents / 100),
    desiredDomain: "",
    details: `Auto-created from paid order ${ctx.orderId}. Add-ons: ${needsConcierge.join(", ")}${ctx.invitationId ? ` (Invitation ${ctx.invitationId})` : ""}`,
    locale: "EN",
    status: "paid",
    stripeOrderId: ctx.orderId,
  });
  await MailService.sendCustomRequestNotification(req).catch(() => false);
}

export async function fulfillAgencyPackOrder(ctx: FulfillmentContext): Promise<{ inserted: boolean }> {
  const perCreditCents = Math.round(ctx.amountCents / AGENCY_ROYAL_PACK.credits);
  let insertedAny = false;
  for (let i = 1; i <= AGENCY_ROYAL_PACK.credits; i++) {
    const res = await EventPassStore.recordPaidOrder({
      orderId: `${ctx.orderId}_c${i}`,
      userId: ctx.userId,
      canonicalEmail: ctx.canonical,
      customerEmail: ctx.customerEmail,
      tier: "royal",
      orderKind: "agency_pack",
      addons: [],
      templateSlug: null,
      invitationId: null,
      paymentIntentId: ctx.paymentIntentId,
      invoiceUrl: ctx.invoiceUrl,
      upgradedFromOrderId: null,
      amountCents: perCreditCents,
    });
    if (res.inserted) insertedAny = true;
  }
  if (ctx.userId) await CustomerAccountStore.grantPermissions(ctx.userId, permissionsForTiers(["royal"]));
  return { inserted: insertedAny };
}

export async function fulfillAddonsOnlyOrder(ctx: FulfillmentContext): Promise<{ inserted: boolean }> {
  const { inserted } = await EventPassStore.recordPaidOrder({
    orderId: ctx.orderId,
    userId: ctx.userId,
    canonicalEmail: ctx.canonical,
    customerEmail: ctx.customerEmail,
    tier: "essential" as PricingTierId,
    orderKind: "addon",
    addons: ctx.addons,
    templateSlug: ctx.templateSlug,
    invitationId: ctx.invitationId,
    paymentIntentId: ctx.paymentIntentId,
    invoiceUrl: ctx.invoiceUrl,
    upgradedFromOrderId: null,
    amountCents: ctx.amountCents,
  });
  if (inserted) {
    if (ctx.userId && ctx.invitationId) {
      await InvitationStore.mergeEnabledAddons(ctx.invitationId, ctx.userId, ctx.addons);
    }
    await createFulfillmentTicketsForAddons(ctx);
  }
  return { inserted };
}

export async function fulfillBespokeOrder(
  ctx: FulfillmentContext,
  bespokePkgRaw: string | undefined,
  requestIdRaw: string | undefined,
): Promise<{ inserted: boolean }> {
  const packageId: BespokePackageId = isValidBespokePackageId(bespokePkgRaw) ? bespokePkgRaw : "done-for-you-setup";
  const { inserted } = await EventPassStore.recordPaidOrder({
    orderId: ctx.orderId,
    userId: ctx.userId,
    canonicalEmail: ctx.canonical,
    customerEmail: ctx.customerEmail,
    tier: "royal",
    orderKind: "bespoke",
    addons: packageId === "done-for-you-setup" ? ["done-for-you"] : [],
    templateSlug: ctx.templateSlug,
    invitationId: ctx.invitationId,
    paymentIntentId: ctx.paymentIntentId,
    invoiceUrl: ctx.invoiceUrl,
    upgradedFromOrderId: null,
    amountCents: ctx.amountCents,
  });
  if (inserted) {
    const cleanReqId = requestIdRaw?.trim() ?? "";
    const updated = /^req_[a-f0-9]{16}$/.test(cleanReqId)
      ? await CustomRequestStore.updateStatus(cleanReqId, "paid", ctx.orderId)
      : null;
    const ticket =
      updated ??
      (await CustomRequestStore.create({
        userId: ctx.userId,
        invitationId: ctx.invitationId,
        packageId,
        name: ctx.customerEmail ?? "Paid Client",
        email: ctx.customerEmail ?? "paid-client@elegant-invites.com",
        phone: "",
        eventType: "Bespoke Paid Order",
        eventDate: "",
        guestCount: null,
        budgetEur: Math.round(ctx.amountCents / 100),
        desiredDomain: "",
        details: `Paid Bespoke Order ${ctx.orderId} (${packageId}).`,
        locale: "EN",
        status: "paid",
        stripeOrderId: ctx.orderId,
      }));
    await MailService.sendCustomRequestNotification(ticket).catch(() => false);
  }
  return { inserted };
}
