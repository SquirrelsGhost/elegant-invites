import type { NextRequest } from "next/server";
import { getTemplateBySlug } from "@/data/templatesCatalog";
import { err, ok } from "@/lib/api";
import { getPricingTier } from "@/lib/constants";
import { isPublicInvitePath } from "@/lib/seoLocales";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { PhotoStore } from "@/services/invites/PhotoStore";
import { MAX_PHOTO_BYTES, cleanPhotoText, detectAllowedImageMime } from "@/services/invites/photoValidation";

const MAX_FORM_BODY_BYTES = 2_000_000;

function parseOptInt(raw: FormDataEntryValue | null, maxVal = 8000): number | null {
  if (typeof raw !== "string") return null;
  const n = Math.trunc(Number(raw));
  return Number.isFinite(n) && n > 0 && n <= maxVal ? n : null;
}

export async function GET(req: NextRequest): Promise<Response> {
  try {
    const slug = req.nextUrl.searchParams.get("slug")?.trim().toLowerCase() ?? "";
    if (!isPublicInvitePath(`/i/${slug}`)) return err("Invalid invitation slug.", 400);

    const tpl = getTemplateBySlug(slug);
    if (tpl) {
      const photos = await PhotoStore.listBySlug(slug);
      return ok({ enabled: true, isDemo: true, limit: 500, count: photos.length, photos });
    }

    const inv = await InvitationStore.findBySlug(slug);
    if (!inv || !inv.published) return err("Invitation not found.", 404);

    const limit = getPricingTier(inv.tier)?.photoLimit ?? 0;
    const enabled = limit !== 0;
    const [count, photos] = enabled ? await Promise.all([PhotoStore.countBySlug(slug), PhotoStore.listBySlug(slug)]) : [0, []];
    return ok({ enabled, isDemo: false, limit, count, photos });
  } catch (error) {
    console.error("[GET /api/photos]", error);
    return err("Failed to load guest photos.");
  }
}

export async function POST(req: NextRequest): Promise<Response> {
  try {
    const rawLen = req.headers.get("content-length");
    if (rawLen !== null) {
      const declared = Number(rawLen);
      if (!Number.isFinite(declared) || declared <= 0 || declared > MAX_FORM_BODY_BYTES) {
        return err("Upload payload too large (max 1.5 MB image).", 413);
      }
    }

    const form = await req.formData().catch(() => null);
    if (!form) return err("Invalid multipart upload payload.", 400);

    const slug = typeof form.get("slug") === "string" ? String(form.get("slug")).trim().toLowerCase() : "";
    if (!isPublicInvitePath(`/i/${slug}`)) return err("Invalid invitation slug.", 400);
    if (getTemplateBySlug(slug)) return err("Uploads are disabled on demo showcase invitations.", 400);

    const inv = await InvitationStore.findBySlug(slug);
    if (!inv || !inv.published) return err("Invitation not found.", 404);

    const limit = getPricingTier(inv.tier)?.photoLimit ?? 0;
    if (limit === 0) return err("Guest Photo Wall requires a Signature or Royal Pass.", 403);

    if (typeof limit === "number") {
      const existingCount = await PhotoStore.countBySlug(slug);
      if (existingCount >= limit) return err(`Photo wall limit of ${limit} photos reached.`, 403);
    }

    const guestName = cleanPhotoText(form.get("guestName"), 60);
    if (!guestName || guestName.length < 2) return err("Guest name is required (min 2 characters).", 400);
    const caption = cleanPhotoText(form.get("caption"), 180);

    const fileEntry = form.get("file");
    if (!(fileEntry instanceof File)) return err("Image file is required.", 400);
    if (fileEntry.size <= 0 || fileEntry.size > MAX_PHOTO_BYTES) {
      return err("Image must be between 1 byte and 1.5 MB.", 400);
    }

    const bytes = Buffer.from(await fileEntry.arrayBuffer());
    const mimeType = detectAllowedImageMime(bytes);
    if (!mimeType) return err("Only JPEG, PNG, or WebP images are allowed.", 400);

    const photo = await PhotoStore.create({
      inviteSlug: slug,
      guestName,
      caption,
      mimeType,
      bytes,
      width: parseOptInt(form.get("width")),
      height: parseOptInt(form.get("height")),
    });
    return ok({ photo }, 201);
  } catch (error) {
    console.error("[POST /api/photos]", error);
    return err("Failed to upload photo.");
  }
}
