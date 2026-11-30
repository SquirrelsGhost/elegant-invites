import type { NextRequest } from "next/server";
import { err, ok } from "@/lib/api";
import { cleanTextField } from "@/lib/inviteValidation";
import { extractClientIp, isRateLimited } from "@/lib/rateLimit";
import { canonicalizeEmail } from "@/lib/sicherheit/canonicalEmail";
import { readBoundedJsonObject } from "@/lib/sicherheit/requestGuard";
import { isValidBespokePackageId } from "@/lib/upsellCatalog";
import { MailService } from "@/services/mail/MailService";
import { getSessionUser } from "@/services/sicherheit/SessionUserService";
import { TranslationService } from "@/services/TranslationService";
import { CustomRequestStore } from "@/services/upsells/CustomRequestStore";

export async function POST(req: NextRequest): Promise<Response> {
  try {
    const ip = extractClientIp(req);
    if (isRateLimited(`custom-req:${ip}`, 8, 10 * 60_000)) {
      return err("Too many requests. Please wait a few minutes.", 429);
    }

    const body = await readBoundedJsonObject(req, 8192);
    if (!body) return err("Invalid request payload.", 400);

    // Silent honeypot reject
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return ok({ id: "req_accepted", status: "new" }, 201);
    }

    const rawPkg = typeof body.packageId === "string" ? body.packageId.trim() : "";
    if (!isValidBespokePackageId(rawPkg)) return err("Invalid bespoke package.", 400);

    const name = cleanTextField(body.name, 90);
    if (name.length < 2) return err("Please enter your name.", 400);

    const rawEmail = typeof body.email === "string" ? body.email.trim() : "";
    const canonical = rawEmail ? canonicalizeEmail(rawEmail) : null;
    if (!canonical) return err("Please enter a valid email address.", 400);

    const phone = cleanTextField(body.phone, 40);
    const eventType = cleanTextField(body.eventType, 60);
    const eventDate = cleanTextField(body.eventDate, 40);
    const desiredDomain = cleanTextField(body.desiredDomain, 100).toLowerCase();
    const details = cleanTextField(body.details, 1500);

    const guestCount =
      typeof body.guestCount === "number" && Number.isFinite(body.guestCount)
        ? Math.min(5000, Math.max(1, Math.trunc(body.guestCount)))
        : null;
    const budgetEur =
      typeof body.budgetEur === "number" && Number.isFinite(body.budgetEur)
        ? Math.min(50_000, Math.max(20, Math.trunc(body.budgetEur)))
        : null;

    const rawInvId = typeof body.invitationId === "string" ? body.invitationId.trim() : "";
    const invitationId = /^inv_[a-f0-9]{16}$/.test(rawInvId) ? rawInvId : null;

    const [user, locale] = await Promise.all([
      getSessionUser(req),
      TranslationService.GetUserLocale(),
    ]);

    const record = await CustomRequestStore.create({
      userId: user && !user.banned ? user.id : null,
      invitationId,
      packageId: rawPkg,
      name,
      email: rawEmail.toLowerCase(),
      phone,
      eventType,
      eventDate,
      guestCount,
      budgetEur,
      desiredDomain,
      details,
      locale,
    });

    await Promise.all([
      MailService.sendCustomRequestNotification(record).catch(() => false),
      MailService.sendCustomRequestConfirmation(record).catch(() => false),
    ]);

    return ok({ id: record.id, status: record.status }, 201);
  } catch (error) {
    console.error("[POST /api/custom-requests]", error);
    return err("Could not submit atelier request.");
  }
}
