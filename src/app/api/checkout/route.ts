import type { NextRequest } from "next/server";
import { err, ok } from "@/lib/api";
import { TEMPLATE_SLUGS, getPricingTier } from "@/lib/constants";
import { readBoundedJsonObject, resolveTrustedOrigin } from "@/lib/sicherheit/requestGuard";
import { TIER_RANK } from "@/services/billing/eventPassDbMapper";
import { EventPassStore } from "@/services/billing/EventPassStore";
import { createInviteCheckoutSession } from "@/services/billing/StripeCheckoutService";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { getSessionUser } from "@/services/sicherheit/SessionUserService";
import { TranslationService } from "@/services/TranslationService";
import type { PricingTierId } from "@/types/invite.types";

export async function POST(req: NextRequest): Promise<Response> {
  try {
    const body = await readBoundedJsonObject(req, 4096);
    if (!body) return err("Invalid checkout request.", 400);

    const tierId = typeof body.tierId === "string" ? body.tierId.trim() : "";
    const targetTier = getPricingTier(tierId);
    if (!targetTier) return err("Unknown pricing tier.", 400);

    const rawSlug = typeof body.templateSlug === "string" ? body.templateSlug.trim() : "";
    const templateSlug = (TEMPLATE_SLUGS as readonly string[]).includes(rawSlug) ? rawSlug : undefined;
    const rawInvId = typeof body.invitationId === "string" ? body.invitationId.trim() : "";
    const invitationId = /^inv_[a-f0-9]{16}$/.test(rawInvId) ? rawInvId : undefined;

    const locale = await TranslationService.GetUserLocale();
    const user = await getSessionUser(req);
    const origin = resolveTrustedOrigin(req);

    let upgradeFromOrderId: string | undefined;
    let upgradeFromTier: PricingTierId | undefined;
    let validatedInvId = invitationId;

    if (user && !user.banned && invitationId) {
      const owned = await InvitationStore.findByIdForOwner(invitationId, user.id);
      if (!owned) {
        validatedInvId = undefined;
      } else {
        const activePass = await EventPassStore.findActivePassForInvitation(invitationId, user.id);
        if (activePass) {
          if (TIER_RANK[activePass.tier] >= TIER_RANK[targetTier.id]) {
            return err("This invitation already has this pass tier or higher.", 409);
          }
          upgradeFromOrderId = activePass.orderId;
          upgradeFromTier = activePass.tier;
        }
      }
    }

    const result = await createInviteCheckoutSession({
      tierId: targetTier.id,
      templateSlug,
      invitationId: validatedInvId,
      origin,
      locale,
      userId: user && !user.banned ? user.id : undefined,
      customerEmail: user && !user.banned ? user.email : undefined,
      upgradeFromOrderId,
      upgradeFromTier,
    });

    if (!result.ok) return err(result.error, result.status);
    return ok({ url: result.url });
  } catch (error) {
    console.error("[POST /api/checkout]", error);
    return err("Checkout failed.");
  }
}
