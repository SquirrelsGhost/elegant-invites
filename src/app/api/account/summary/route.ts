import { err, ok } from "@/lib/api";
import { EventPassStore } from "@/services/billing/EventPassStore";
import { InvitationStore } from "@/services/invites/InvitationStore";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";
import { getSessionUser } from "@/services/sicherheit/SessionUserService";
import { Sitzungswachdienst } from "@/services/sicherheit/Sitzungswachdienst";

export async function GET(req: Request): Promise<Response> {
  try {
    const user = await getSessionUser(req);
    if (!user || user.banned) return err("Authentication required.", 401);

    const [account, orders, invitations, activeSessionsCount] = await Promise.all([
      CustomerAccountStore.findById(user.id),
      EventPassStore.listByUser(user.id),
      InvitationStore.listByOwner(user.id),
      Sitzungswachdienst.zaehleAktiveNutzerSitzungen(user.id),
    ]);

    return ok({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        emailVerifiedAt: account?.emailVerifiedAt ?? null,
        isCockpitAdmin: !account,
        permissions: user.permissions,
      },
      orders,
      activeSessionsCount,
      invitationsCount: invitations.length,
    });
  } catch (error) {
    console.error("[GET /api/account/summary]", error);
    return err("Failed to load account summary.");
  }
}
