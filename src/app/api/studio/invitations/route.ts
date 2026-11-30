import { headers } from "next/headers";
import { err, ok } from "@/lib/api";
import { parseCreateInvitationBody } from "@/lib/inviteValidation";
import { readBoundedJsonObject } from "@/lib/sicherheit/requestGuard";
import { EventPassStore } from "@/services/billing/EventPassStore";
import {
  evaluatePublishGate,
  isAdminOrDevBypass,
  resolveStudioState,
  sanitizeVerifiedExtrasForWrite,
} from "@/services/billing/studioEntitlements";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { MailService } from "@/services/mail/MailService";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";

export async function GET(): Promise<Response> {
  try {
    const hdrs = await headers();
    const userId = hdrs.get("x-user-id")?.trim();
    if (!userId) return err("Authentication required.", 401);
    const perms = (hdrs.get("x-user-permissions") ?? "").split(",").filter(Boolean);
    const [invitations, studio] = await Promise.all([
      InvitationStore.listByOwner(userId),
      resolveStudioState(userId, perms),
    ]);
    return ok({ invitations, ...studio });
  } catch (error) {
    console.error("[GET /api/studio/invitations]", error);
    return err("Failed to load invitations.");
  }
}

export async function POST(req: Request): Promise<Response> {
  try {
    const hdrs = await headers();
    const userId = hdrs.get("x-user-id")?.trim();
    if (!userId) return err("Authentication required.", 401);
    const perms = (hdrs.get("x-user-permissions") ?? "").split(",").filter(Boolean);

    const body = await readBoundedJsonObject(req, 16_384);
    if (!body) return err("Invalid invitation payload.", 400);
    const parsed = parseCreateInvitationBody(body);
    if (!parsed.ok) return err(parsed.error, 400);

    const gate = await evaluatePublishGate({
      userId,
      perms,
      published: parsed.data.published === true,
      whiteLabel: parsed.data.whiteLabel === true,
      conciergeRequested: parsed.data.conciergeRequested === true,
      hasSecondaryLocale: parsed.data.secondaryLocale !== null,
    });
    if (!gate.ok) return err(gate.error, gate.status);

    const verifiedExtras = await sanitizeVerifiedExtrasForWrite({
      userId,
      perms,
      incomingExtras: parsed.data.extras,
      boundPass: gate.boundPass,
    });
    const basePayload = { ...parsed.data, ...(verifiedExtras ? { extras: verifiedExtras } : {}) };
    const payload = parsed.data.published
      ? { ...basePayload, tier: gate.effectiveTier }
      : { ...basePayload, tier: gate.effectiveTier, whiteLabel: false, conciergeRequested: false };

    const created = await InvitationStore.create(userId, payload);
    if (!created.ok) return err(created.error, created.status);

    if (parsed.data.published && !isAdminOrDevBypass(perms) && gate.boundPass) {
      await EventPassStore.bindOrderToInvitation(gate.boundPass.orderId, userId, created.record.id);
    }
    if (created.record.published && created.record.conciergeRequested) {
      try {
        const account = await CustomerAccountStore.findById(userId);
        await MailService.sendConciergeRequestNotification({
          invitationId: created.record.id,
          slug: created.record.slug,
          hostsLine: created.record.hostsLine,
          ownerName: account?.name ?? decodeURIComponent(hdrs.get("x-user-name") ?? "Host"),
          ownerEmail: account?.email ?? "unknown@elegant-invites.com",
          eventDate: created.record.dateLabel,
          venueCity: created.record.venueCity,
        });
      } catch (mailError) {
        console.error("[POST /api/studio/invitations] Concierge alert failed:", mailError);
      }
    }
    return ok({ invitation: created.record }, 201);
  } catch (error) {
    console.error("[POST /api/studio/invitations]", error);
    return err("Failed to create invitation.");
  }
}
