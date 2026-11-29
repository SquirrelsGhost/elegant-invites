import type { NextRequest } from "next/server";
import { err, ok } from "@/lib/api";
import { canonicalizeEmail } from "@/lib/sicherheit/canonicalEmail";
import { EventPassStore } from "@/services/billing/EventPassStore";
import { retrieveStripeCheckoutSession } from "@/services/billing/StripeCheckoutService";
import { fulfillStripeCheckoutSession } from "@/services/billing/StripeWebhookService";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";
import { getSessionUser } from "@/services/sicherheit/SessionUserService";

const SESSION_ID_RE = /^cs_(?:test|live)_[a-zA-Z0-9]{10,120}$/;

export async function GET(req: NextRequest): Promise<Response> {
  try {
    const sessionId = req.nextUrl.searchParams.get("session_id")?.trim() ?? "";
    if (!SESSION_ID_RE.test(sessionId)) {
      return err("Invalid Stripe checkout session ID.", 400);
    }

    const session = await retrieveStripeCheckoutSession(sessionId);
    if (!session || session.metadata?.project !== "elegant-invites") {
      return err("Checkout session not found.", 404);
    }

    const tier = session.metadata?.tier ?? null;
    const invitationId = session.metadata?.invitationId ?? null;
    if (session.payment_status !== "paid") {
      return ok({ status: "pending", tier, invitationId, claimed: false, accountExists: false });
    }

    await fulfillStripeCheckoutSession(session);
    const rawEmail = session.customer_details?.email?.trim() || session.customer_email?.trim() || "";
    const canonical = rawEmail ? canonicalizeEmail(rawEmail) : null;
    const user = await getSessionUser(req);

    if (user && !user.banned) {
      const userCanonical = canonicalizeEmail(user.email);
      const matchesOwner =
        session.metadata?.user_id === user.id || (canonical !== null && userCanonical === canonical);
      if (matchesOwner && canonical) {
        await EventPassStore.claimUnlinkedOrdersByEmail(user.id, canonical);
      }
      return ok({
        status: "paid",
        tier,
        invitationId,
        claimed: matchesOwner,
        accountExists: true,
      });
    }

    const accountExists = canonical ? Boolean(await CustomerAccountStore.findByCanonicalEmail(canonical)) : false;
    return ok({
      status: "paid",
      tier,
      invitationId,
      claimed: false,
      accountExists,
    });
  } catch (error) {
    console.error("[GET /api/checkout/verify]", error);
    return err("Failed to verify checkout session.");
  }
}
