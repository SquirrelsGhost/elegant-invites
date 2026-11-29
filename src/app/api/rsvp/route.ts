import { err, ok } from "@/lib/api";
import { isPublicInvitePath } from "@/lib/seoLocales";
import { canonicalizeEmail } from "@/lib/sicherheit/canonicalEmail";
import { readBoundedJsonObject } from "@/lib/sicherheit/requestGuard";
import { RsvpStore } from "@/services/invites/RsvpStore";

function cleanText(raw: unknown, maxLen: number): string | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw.replace(/[\u0000-\u001f\u007f<>]/g, "").trim().slice(0, maxLen);
  return cleaned || null;
}

export async function POST(req: Request): Promise<Response> {
  try {
    const body = await readBoundedJsonObject(req, 4096);
    if (!body) return err("Invalid RSVP payload.", 400);

    const inviteSlug = typeof body.inviteSlug === "string" ? body.inviteSlug.trim().toLowerCase() : "";
    if (!isPublicInvitePath(`/i/${inviteSlug}`)) {
      return err("Invalid invitation slug.", 400);
    }

    const guestName = cleanText(body.guestName, 80);
    if (!guestName || guestName.length < 2) {
      return err("Guest name is required.", 400);
    }

    const rawEmail = typeof body.guestEmail === "string" ? body.guestEmail.trim() : "";
    const guestEmail = rawEmail ? canonicalizeEmail(rawEmail) : null;
    if (rawEmail && !guestEmail) {
      return err("Invalid guest email address.", 400);
    }

    const attending = body.attending !== false;
    const rawParty = typeof body.partySize === "number" ? Math.trunc(body.partySize) : 1;
    const partySize = Math.min(12, Math.max(1, Number.isFinite(rawParty) ? rawParty : 1));
    const dietaryNote = cleanText(body.dietaryNote, 200);
    const message = cleanText(body.message, 400);

    const recorded = await RsvpStore.record({
      inviteSlug,
      guestName,
      guestEmail,
      attending,
      partySize,
      dietaryNote,
      message,
    });

    return ok({ id: recorded.id, inviteSlug: recorded.inviteSlug, attending: recorded.attending }, 201);
  } catch (error) {
    console.error("[POST /api/rsvp]", error);
    return err("Could not record RSVP.");
  }
}
