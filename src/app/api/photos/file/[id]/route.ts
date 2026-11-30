import { NextResponse } from "next/server";
import { err } from "@/lib/api";
import { PhotoStore } from "@/services/invites/PhotoStore";

const PHOTO_ID_RE = /^ph_[a-f0-9]{16}$/;

export async function GET(_req: Request, context: { params: Promise<{ id: string }> }): Promise<Response> {
  try {
    const { id } = await context.params;
    if (!PHOTO_ID_RE.test(id)) return err("Invalid photo ID.", 400);

    const file = await PhotoStore.getBinaryById(id);
    if (!file) return err("Photo not found.", 404);

    return new NextResponse(new Uint8Array(file.bytes), {
      status: 200,
      headers: {
        "Content-Type": file.mimeType,
        "Content-Disposition": "inline",
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("[GET /api/photos/file/[id]]", error);
    return err("Failed to load photo.");
  }
}
