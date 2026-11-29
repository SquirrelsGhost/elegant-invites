import { hasPermission } from "@/lib/permissions";
import { EventPassStore } from "@/services/billing/EventPassStore";
import { isStripeConfigured } from "@/services/billing/StripeCheckoutService";
import type { EventPassOrder } from "@/types/billing.types";
import type { PricingTierId } from "@/types/invite.types";

export function isAdminOrDevBypass(perms: readonly string[]): boolean {
  return hasPermission(perms, "cockpit:*") || (!isStripeConfigured() && process.env.NODE_ENV !== "production");
}

export interface PublishGateInput {
  userId: string;
  invitationId?: string;
  perms: readonly string[];
  published: boolean;
  whiteLabel: boolean;
  conciergeRequested: boolean;
  hasSecondaryLocale: boolean;
}

export type PublishGateResult =
  | { ok: true; effectiveTier: PricingTierId; canWhiteLabel: boolean; boundPass: EventPassOrder | null }
  | { ok: false; error: string; status: number };

export async function resolveStudioState(userId: string, perms: readonly string[]) {
  const adminOrDev = isAdminOrDevBypass(perms);
  const orders = await EventPassStore.listByUser(userId);
  const passByInvitationId: Record<string, PricingTierId> = {};
  const availablePasses: EventPassOrder[] = [];
  for (const o of orders) {
    if (o.status !== "paid") continue;
    if (o.invitationId) passByInvitationId[o.invitationId] = o.tier;
    else availablePasses.push(o);
  }
  const canPublish = adminOrDev || availablePasses.length > 0 || Object.keys(passByInvitationId).length > 0;
  const canWhiteLabel =
    adminOrDev ||
    availablePasses.some((p) => p.tier === "royal") ||
    Object.values(passByInvitationId).some((t) => t === "royal");
  return { passByInvitationId, availablePasses, canPublish, canWhiteLabel, isAdminOrDev: adminOrDev };
}

export async function evaluatePublishGate(input: PublishGateInput): Promise<PublishGateResult> {
  if (isAdminOrDevBypass(input.perms)) {
    return { ok: true, effectiveTier: "royal", canWhiteLabel: true, boundPass: null };
  }
  const activePass = input.invitationId
    ? await EventPassStore.findActivePassForInvitation(input.invitationId, input.userId)
    : null;

  if (!input.published) {
    const tier = activePass?.tier ?? "essential";
    return { ok: true, effectiveTier: tier, canWhiteLabel: tier === "royal", boundPass: activePass };
  }

  let pass = activePass;
  if (!pass && input.invitationId) {
    pass = await EventPassStore.consumeAvailablePassForInvitation(input.userId, input.invitationId);
  } else if (!pass) {
    const avail = await EventPassStore.listAvailablePasses(input.userId);
    pass = avail[0] ?? null;
  }

  if (!pass) {
    return { ok: false, error: "Unlock an Event Pass to publish this invitation live.", status: 403 };
  }
  if (input.hasSecondaryLocale && pass.tier === "essential") {
    return { ok: false, error: "Bilingual invitations require a Signature or Royal Pass.", status: 403 };
  }
  if ((input.whiteLabel || input.conciergeRequested) && pass.tier !== "royal") {
    return { ok: false, error: "White-label and concierge setup require the Royal Pass.", status: 403 };
  }
  return { ok: true, effectiveTier: pass.tier, canWhiteLabel: pass.tier === "royal", boundPass: pass };
}
