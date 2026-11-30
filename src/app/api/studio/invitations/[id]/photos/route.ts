import { headers } from "next/headers";
import { err, ok } from "@/lib/api";
import { getPricingTier } from "@/lib/constants";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { PhotoStore } from "@/services/invites/PhotoStore";

const PHOTO_ID_RE = /^ph_[a-f0-9]{16}$/;

export async function GET(_req: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  try {
    const hdrs = await headers();
    const userId = hdrs.get("x-user-id")?.trim();
    if (!userId) return err("Authentication required.", 401);

    const { id } = await context.params;
    const inv = await InvitationStore.findByIdForOwner(id, userId);
    if (!inv) return err("Invitation not found.", 404);

    const limit = getPricingTier(inv.tier)?.photoLimit ?? 0;
    const photos = await PhotoStore.listBySlug(inv.slug, 200);
    return ok({ count: photos.length, limit, photos });
  } catch (error) {
    console.error("[GET /api/studio/invitations/[id]/photos]", error);
    return err("Failed to load studio photos.");
  }
}

export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  try {
    const hdrs = await headers();
    const userId = hdrs.get("x-user-id")?.trim();
    if (!userId) return err("Authentication required.", 401);

    const { id } = await context.params;
    const inv = await InvitationStore.findByIdForOwner(id, userId);
    if (!inv) return err("Invitation not found.", 404);

    const photoId = new URL(req.url).searchParams.get("photoId")?.trim() ?? "";
    if (!PHOTO_ID_RE.test(photoId)) return err("Invalid photo ID.", 400);

    const deleted = await PhotoStore.deleteByIdForSlug(photoId, inv.slug);
    if (!deleted) return err("Photo not found.", 404);
    return ok({ deleted: true, photoId });
  } catch (error) {
    console.error("[DELETE /api/studio/invitations/[id]/photos]", error);
    return err("Failed to delete photo.");
  }
}
