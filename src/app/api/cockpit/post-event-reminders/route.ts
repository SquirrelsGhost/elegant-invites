import { headers } from "next/headers";
import { err, ok } from "@/lib/api";
import { SITE_ORIGIN } from "@/lib/constants";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { MailService } from "@/services/mail/MailService";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";

export async function POST(): Promise<Response> {
  try {
    const hdrs = await headers();
    const operatorId = hdrs.get("x-user-id")?.trim();
    if (!operatorId) return err("Unauthorized", 401);

    const candidates = await InvitationStore.listPostEventReminderCandidates();
    let sentCount = 0;
    let skippedCount = 0;

    for (const inv of candidates) {
      const account = await CustomerAccountStore.findById(inv.ownerUserId);
      if (!account?.email) {
        skippedCount += 1;
        continue;
      }
      const sent = await MailService.sendPostEventUpsellEmail({
        to: account.email,
        hostsLine: inv.hostsLine,
        slug: inv.slug,
        studioUrl: `${SITE_ORIGIN}/studio`,
      });
      if (sent) {
        await InvitationStore.markPostEventEmailSent(inv.id, inv.ownerUserId);
        sentCount += 1;
      } else {
        skippedCount += 1;
      }
    }

    return ok({ candidatesCount: candidates.length, sentCount, skippedCount });
  } catch (error) {
    console.error("[POST /api/cockpit/post-event-reminders]", error);
    return err("Failed to send post-event reminders.");
  }
}
