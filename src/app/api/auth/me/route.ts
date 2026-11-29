import { err, ok } from "@/lib/api";
import { getSessionUser } from "@/services/sicherheit/SessionUserService";

export async function GET(req: Request): Promise<Response> {
  try {
    const user = await getSessionUser(req);
    if (!user || user.banned) {
      return ok({ authenticated: false, user: null });
    }
    return ok({
      authenticated: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        permissions: user.permissions,
      },
    });
  } catch (error) {
    console.error("[GET /api/auth/me]", error);
    return err("Failed to resolve session.");
  }
}
