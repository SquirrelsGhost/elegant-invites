import { err, ok } from "@/lib/api";
import { LOCALE_COOKIE_NAME, normalizeLocale } from "@/lib/seoLocales";
import { readBoundedJsonObject } from "@/lib/sicherheit/requestGuard";

export async function POST(req: Request): Promise<Response> {
  try {
    const body = await readBoundedJsonObject(req, 1024);
    const locale = normalizeLocale(typeof body?.locale === "string" ? body.locale : null);
    if (!locale) return err("Unsupported locale.", 400);

    const res = ok({ locale });
    res.cookies.set(LOCALE_COOKIE_NAME, locale, {
      path: "/",
      httpOnly: false,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 365 * 24 * 60 * 60,
    });
    return res;
  } catch (error) {
    console.error("[POST /api/locale]", error);
    return err("Internal server error");
  }
}
