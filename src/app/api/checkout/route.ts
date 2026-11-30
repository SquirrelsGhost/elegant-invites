import type { NextRequest } from "next/server";
import { err, ok } from "@/lib/api";
import { TEMPLATE_SLUGS, getPricingTier } from "@/lib/constants";
import { readBoundedJsonObject, resolveTrustedOrigin } from "@/lib/sicherheit/requestGuard";
import { getBespokePackageById, normalizeAddonIds } from "@/lib/upsellCatalog";
import { TIER_RANK } from "@/services/billing/eventPassDbMapper";
import { EventPassStore } from "@/services/billing/EventPassStore";
import { createInviteCheckoutSession } from "@/services/billing/StripeCheckoutService";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { getSessionUser } from "@/services/sicherheit/SessionUserService";
import { TranslationService } from "@/services/TranslationService";
import type { PricingTierId } from "@/types/invite.types";
import type { CheckoutMode } from "@/types/upsell.types";

const VALID_MODES = new Set<CheckoutMode>(["pass", "addons_only", "agency_pack", "bespoke_package"]);

export async function POST(req: NextRequest): Promise<Response> {
  try {
    const body = await readBoundedJsonObject(req, 4096);
    if (!body) return err("Invalid checkout request.", 400);

    if (body.waiveWithdrawal !== true) {
      return err("Please confirm the Terms and immediate digital delivery notice before checkout.", 400);
    }

    const rawMode = typeof body.checkoutMode === "string" ? body.checkoutMode.trim() : "pass";
    const checkoutMode: CheckoutMode = VALID_MODES.has(rawMode as CheckoutMode) ? (rawMode as CheckoutMode) : "pass";
    const addons = normalizeAddonIds(body.addons);
    const bespokePackageId = typeof body.bespokePackageId === "string" ? body.bespokePackageId.trim() : undefined;
    const rawReqId = typeof body.requestId === "string" ? body.requestId.trim() : "";
    const requestId = /^req_[a-f0-9]{16}$/.test(rawReqId) ? rawReqId : undefined;

    const rawSlug = typeof body.templateSlug === "string" ? body.templateSlug.trim() : "";
    const templateSlug = (TEMPLATE_SLUGS as readonly string[]).includes(rawSlug) ? rawSlug : undefined;
    const rawInvId = typeof body.invitationId === "string" ? body.invitationId.trim() : "";
    const invitationId = /^inv_[a-f0-9]{16}$/.test(rawInvId) ? rawInvId : undefined;

    const locale = await TranslationService.GetUserLocale();
    const user = await getSessionUser(req);
    const origin = resolveTrustedOrigin(req);

    if (checkoutMode === "bespoke_package") {
      const pkg = getBespokePackageById(bespokePackageId);
      if (!pkg || !pkg.instantCheckout) return err("Selected package requires a custom quote.", 400);
      const res = await createInviteCheckoutSession({
        checkoutMode, bespokePackageId: pkg.id, requestId, invitationId, origin, locale,
        userId: user && !user.banned ? user.id : undefined,
        customerEmail: user && !user.banned ? user.email : undefined,
      });
      return res.ok ? ok({ url: res.url }) : err(res.error, res.status);
    }

    if (checkoutMode === "agency_pack") {
      const res = await createInviteCheckoutSession({
        checkoutMode, origin, locale,
        userId: user && !user.banned ? user.id : undefined,
        customerEmail: user && !user.banned ? user.email : undefined,
      });
      return res.ok ? ok({ url: res.url }) : err(res.error, res.status);
    }

    if (checkoutMode === "addons_only") {
      if (!user || user.banned) return err("Please sign in to add modules to your invitation.", 401);
      if (!invitationId) return err("Select a saved invitation first.", 400);
      const owned = await InvitationStore.findByIdForOwner(invitationId, user.id);
      if (!owned) return err("Invitation not found.", 404);
      const existing = new Set(await EventPassStore.listAddonsForInvitation(invitationId, user.id));
      const pendingAddons = addons.filter((id) => !existing.has(id));
      if (pendingAddons.length === 0) return err("All selected add-ons are already unlocked.", 409);
      const res = await createInviteCheckoutSession({
        checkoutMode, addons: pendingAddons, invitationId, templateSlug: owned.templateSlug,
        origin, locale, userId: user.id, customerEmail: user.email,
      });
      return res.ok ? ok({ url: res.url }) : err(res.error, res.status);
    }

    const tierId = typeof body.tierId === "string" ? body.tierId.trim() : "";
    const targetTier = getPricingTier(tierId);
    if (!targetTier) return err("Unknown pricing tier.", 400);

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
      checkoutMode: "pass",
      tierId: targetTier.id,
      addons,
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
