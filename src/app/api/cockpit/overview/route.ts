import { err, ok } from "@/lib/api";
import { TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import { PRICING_TIERS } from "@/lib/constants";
import { RsvpStore } from "@/services/invites/RsvpStore";
import { readLocalDevVault } from "@/services/sicherheit/localDevJsonStore";

export async function GET(req: Request): Promise<Response> {
  try {
    const operatorId = req.headers.get("x-user-id") ?? "";
    if (!operatorId) {
      return err("Unauthorized", 401);
    }
    const rsvpCount = await RsvpStore.countAll();
    const localOrders = Object.keys(readLocalDevVault().orders).length;
    return ok({
      operatorId,
      templatesCount: TEMPLATES_CATALOG.length,
      tiersCount: PRICING_TIERS.length,
      rsvpCount,
      localOrders,
    });
  } catch (error) {
    console.error("[GET /api/cockpit/overview]", error);
    return err("Failed to load cockpit overview.");
  }
}
