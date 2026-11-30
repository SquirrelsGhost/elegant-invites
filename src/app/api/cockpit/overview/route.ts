import { TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import { err, ok } from "@/lib/api";
import { PRICING_TIERS } from "@/lib/constants";
import { EventPassStore } from "@/services/billing/EventPassStore";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { PhotoStore } from "@/services/invites/PhotoStore";
import { RsvpStore } from "@/services/invites/RsvpStore";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";
import { CustomRequestStore } from "@/services/upsells/CustomRequestStore";

export async function GET(req: Request): Promise<Response> {
  try {
    const operatorId = req.headers.get("x-user-id") ?? "";
    if (!operatorId) {
      return err("Unauthorized", 401);
    }

    const [
      usersCount,
      ordersSummary,
      invSummary,
      rsvpCount,
      photosCount,
      customRequests,
      openCustomRequestsCount,
      postEventCandidates,
    ] = await Promise.all([
      CustomerAccountStore.countAll(),
      EventPassStore.getAdminSummary(),
      InvitationStore.getAdminSummary(),
      RsvpStore.countAll(),
      PhotoStore.countAll(),
      CustomRequestStore.listRecent(30),
      CustomRequestStore.countOpen(),
      InvitationStore.listPostEventReminderCandidates(),
    ]);

    return ok({
      operatorId,
      templatesCount: TEMPLATES_CATALOG.length,
      tiersCount: PRICING_TIERS.length,
      usersCount,
      paidOrdersCount: ordersSummary.paidCount,
      totalRevenueEur: Math.round(ordersSummary.totalRevenueCents / 100),
      invitationsCount: invSummary.totalCount,
      publishedInvitationsCount: invSummary.publishedCount,
      rsvpCount,
      photosCount,
      conciergeRequests: invSummary.conciergeRequests,
      recentOrders: ordersSummary.recentOrders,
      customRequests,
      openCustomRequestsCount,
      postEventCandidatesCount: postEventCandidates.length,
    });
  } catch (error) {
    console.error("[GET /api/cockpit/overview]", error);
    return err("Failed to load cockpit overview.");
  }
}
