import { err, ok } from "@/lib/api";
import { cleanTextField } from "@/lib/inviteValidation";
import { extractClientIp, isRateLimited } from "@/lib/rateLimit";
import { isPublicInvitePath } from "@/lib/seoLocales";
import { readBoundedJsonObject } from "@/lib/sicherheit/requestGuard";
import { InvitationStore } from "@/services/invites/InvitationStore";

function normalizeSearchText(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i");
}

export async function POST(req: Request): Promise<Response> {
  try {
    const ip = extractClientIp(req);
    if (isRateLimited(`seating:${ip}`, 30, 60_000)) {
      return err("Too many seating lookups. Please wait a moment.", 429);
    }

    const body = await readBoundedJsonObject(req, 2048);
    if (!body) return err("Invalid seating lookup request.", 400);

    const inviteSlug = typeof body.inviteSlug === "string" ? body.inviteSlug.trim().toLowerCase() : "";
    if (!isPublicInvitePath(`/i/${inviteSlug}`)) return err("Invalid invitation slug.", 400);

    const rawQuery = cleanTextField(body.query, 80);
    const query = normalizeSearchText(rawQuery);
    if (query.length < 3) {
      return err("Enter at least 3 letters of your name.", 400);
    }

    const invitation = await InvitationStore.findBySlug(inviteSlug);
    if (!invitation || !invitation.published || !invitation.extras?.seatingLookupEnabled) {
      return ok({ matches: [] });
    }

    const guestList = invitation.extras.guestList ?? [];
    const matches = guestList
      .filter((entry) => entry.tableLabel && normalizeSearchText(entry.name).includes(query))
      .slice(0, 3)
      .map((entry) => ({
        name: entry.name,
        tableLabel: entry.tableLabel,
      }));

    return ok({ matches });
  } catch (error) {
    console.error("[POST /api/seating-lookup]", error);
    return err("Seating lookup failed.");
  }
}
