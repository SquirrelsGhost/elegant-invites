import { headers } from "next/headers";
import { err, ok } from "@/lib/api";
import { parsePatchInvitationBody } from "@/lib/inviteValidation";
import { readBoundedJsonObject } from "@/lib/sicherheit/requestGuard";
import { evaluatePublishGate } from "@/services/billing/studioEntitlements";
import { InvitationStore } from "@/services/invites/InvitationStore";

export async function GET(_req: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  try {
    const hdrs = await headers();
    const userId = hdrs.get("x-user-id")?.trim();
    if (!userId) return err("Authentication required.", 401);
    const { id } = await context.params;
    const invitation = await InvitationStore.findByIdForOwner(id, userId);
    if (!invitation) return err("Invitation not found.", 404);
    return ok({ invitation });
  } catch (error) {
    console.error("[GET /api/studio/invitations/[id]]", error);
    return err("Failed to load invitation.");
  }
}

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  try {
    const hdrs = await headers();
    const userId = hdrs.get("x-user-id")?.trim();
    if (!userId) return err("Authentication required.", 401);
    const perms = (hdrs.get("x-user-permissions") ?? "").split(",").filter(Boolean);

    const { id } = await context.params;
    const existing = await InvitationStore.findByIdForOwner(id, userId);
    if (!existing) return err("Invitation not found.", 404);

    const body = await readBoundedJsonObject(req, 16_384);
    if (!body) return err("Invalid invitation update payload.", 400);
    const parsed = parsePatchInvitationBody(body);
    if (!parsed.ok) return err(parsed.error, 400);

    const nextPublished = parsed.data.published ?? existing.published;
    const nextWhiteLabel = parsed.data.whiteLabel ?? existing.whiteLabel;
    const nextConcierge = parsed.data.conciergeRequested ?? existing.conciergeRequested;
    const nextSecondary = parsed.data.secondaryLocale !== undefined ? parsed.data.secondaryLocale : existing.secondaryLocale;

    const gate = await evaluatePublishGate({
      userId,
      invitationId: id,
      perms,
      published: nextPublished,
      whiteLabel: nextWhiteLabel,
      conciergeRequested: nextConcierge,
      hasSecondaryLocale: nextSecondary !== null,
    });
    if (!gate.ok) return err(gate.error, gate.status);

    const updated = await InvitationStore.update(id, userId, {
      ...parsed.data,
      tier: gate.effectiveTier,
      ...(nextPublished ? {} : { whiteLabel: false, conciergeRequested: false }),
    });
    if (!updated.ok) return err(updated.error, updated.status);
    return ok({ invitation: updated.record });
  } catch (error) {
    console.error("[PATCH /api/studio/invitations/[id]]", error);
    return err("Failed to update invitation.");
  }
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  try {
    const hdrs = await headers();
    const userId = hdrs.get("x-user-id")?.trim();
    if (!userId) return err("Authentication required.", 401);
    const { id } = await context.params;
    const deleted = await InvitationStore.delete(id, userId);
    if (!deleted) return err("Invitation not found.", 404);
    return ok({ deleted: true });
  } catch (error) {
    console.error("[DELETE /api/studio/invitations/[id]]", error);
    return err("Failed to delete invitation.");
  }
}
