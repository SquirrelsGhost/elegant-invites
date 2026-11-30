import { headers } from "next/headers";
import { err, ok } from "@/lib/api";
import { readBoundedJsonObject } from "@/lib/sicherheit/requestGuard";
import { CustomRequestStore, isValidCustomRequestStatus } from "@/services/upsells/CustomRequestStore";

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  try {
    const hdrs = await headers();
    const operatorId = hdrs.get("x-user-id")?.trim();
    if (!operatorId) return err("Unauthorized", 401);

    const { id } = await context.params;
    const body = await readBoundedJsonObject(req, 1024);
    if (!body) return err("Invalid update payload.", 400);

    const rawStatus = typeof body.status === "string" ? body.status.trim().toLowerCase() : "";
    if (!isValidCustomRequestStatus(rawStatus)) return err("Invalid request status.", 400);

    const updated = await CustomRequestStore.updateStatus(id, rawStatus);
    if (!updated) return err("Request not found.", 404);
    return ok({ request: updated });
  } catch (error) {
    console.error("[PATCH /api/cockpit/requests/[id]]", error);
    return err("Failed to update request status.");
  }
}
