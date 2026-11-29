import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { err, ok } from "@/lib/api";
import { escapeCsvCell } from "@/lib/inviteUtils";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { RsvpStore } from "@/services/invites/RsvpStore";

export async function GET(req: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  try {
    const hdrs = await headers();
    const userId = hdrs.get("x-user-id")?.trim();
    if (!userId) return err("Authentication required.", 401);

    const { id } = await context.params;
    const inv = await InvitationStore.findByIdForOwner(id, userId);
    if (!inv) return err("Invitation not found.", 404);

    const [rsvps, summary] = await Promise.all([
      RsvpStore.listBySlug(inv.slug),
      RsvpStore.summarizeBySlug(inv.slug),
    ]);

    const format = new URL(req.url).searchParams.get("format");
    if (format === "csv") {
      const header = ["Guest Name", "Email", "Attending", "Party Size", "Dietary / Note", "Message", "Submitted At"];
      const lines = [
        header.map(escapeCsvCell).join(","),
        ...rsvps.map((r) =>
          [
            r.guestName,
            r.guestEmail ?? "",
            r.attending ? "Yes" : "No",
            r.partySize,
            r.dietaryNote ?? "",
            r.message ?? "",
            r.createdAt,
          ]
            .map(escapeCsvCell)
            .join(","),
        ),
      ];
      return new NextResponse(lines.join("\r\n"), {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="${inv.slug}-rsvps.csv"`,
          "Cache-Control": "private, no-store",
        },
      });
    }

    return ok({ summary, rsvps });
  } catch (error) {
    console.error("[GET /api/studio/invitations/[id]/rsvps]", error);
    return err("Failed to load RSVPs.");
  }
}
