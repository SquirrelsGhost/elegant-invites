import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { hasPermission } from "@/lib/permissions";
import { extractClientIp, isRateLimited } from "@/lib/rateLimit";
import { ACCOUNT_LOGIN_PATH, findPolicy, type RoutePolicy } from "@/lib/routePolicies";
import { URL_LOCALE_HEADER, isLocalizableStrippedPath, parseLocalizedPathname } from "@/lib/seoLocales";
import { isTrustedMutationRequest } from "@/lib/sicherheit/requestGuard";
import { applyRefreshedSessionCookie, getSessionUser } from "@/services/sicherheit/SessionUserService";

const API_BURST_PER_MIN = 180;
const OWNER_API_BURST_PER_MIN = 90;
const BURST_WINDOW_MS = 60_000;

function headerSafeValue(value: string): string {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code > 255 || code < 32) return encodeURIComponent(value);
  }
  return value;
}

function applyZoneHeaders(res: NextResponse, policy: RoutePolicy): NextResponse {
  if (policy.zone === "owner") {
    res.headers.set("Cache-Control", "private, no-store, no-cache, must-revalidate");
    res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }
  return res;
}

export async function proxy(req: NextRequest): Promise<NextResponse> {
  const { pathname } = req.nextUrl;

  // Anti-Spoofing: always strip client-supplied identity headers BEFORE any public return!
  const headers = new Headers(req.headers);
  headers.delete("x-user-id");
  headers.delete("x-user-name");
  headers.delete("x-user-permissions");
  headers.delete("x-request-path");
  headers.delete(URL_LOCALE_HEADER);

  let effectivePath = pathname;
  let rewriteTarget: URL | null = null;
  let localePrefix = "";

  if (req.method === "GET" || req.method === "HEAD") {
    const parsed = parseLocalizedPathname(pathname);
    if (parsed.kind !== "default" && isLocalizableStrippedPath(parsed.strippedPath)) {
      const target = req.nextUrl.clone();
      target.pathname = parsed.strippedPath;
      if (parsed.kind === "redirect-en") return NextResponse.redirect(target, 308);
      headers.set(URL_LOCALE_HEADER, parsed.locale);
      effectivePath = parsed.strippedPath;
      rewriteTarget = target;
      localePrefix = `/${parsed.prefix}`;
    }
  }

  // 1. Deny by default
  const policy = findPolicy(req.method, effectivePath);
  if (!policy) return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });

  // 1b. Central CSRF origin check + Pre-DB Layer-7 burst rate limit for APIs
  if (policy.kind === "api") {
    if (req.method !== "GET" && req.method !== "HEAD" && req.method !== "OPTIONS") {
      if (policy.webhook) {
        if (!req.headers.get("stripe-signature")) {
          return NextResponse.json({ success: false, error: "Missing webhook signature." }, { status: 403 });
        }
      } else if (!isTrustedMutationRequest(req, true)) {
        return NextResponse.json({ success: false, error: "Untrusted request origin." }, { status: 403 });
      }
    }
    const ip = extractClientIp(req);
    const limit = policy.zone === "owner" ? OWNER_API_BURST_PER_MIN : API_BURST_PER_MIN;
    const rateKey = ip === "unknown" ? `proxy-api:${policy.zone}:unknown` : `proxy-api:${policy.zone}:${ip}`;
    const rateMax = ip === "unknown" ? limit * 2 : limit;
    if (isRateLimited(rateKey, rateMax, BURST_WINDOW_MS)) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please wait a moment." },
        { status: 429, headers: { "Retry-After": "60" } },
      );
    }
    headers.set("x-request-path", headerSafeValue(`${req.method.toUpperCase()} ${pathname}`));
  }

  // 2. Public fast-path
  const hasSpoofableHeader =
    req.headers.has("x-user-id") ||
    req.headers.has("x-user-name") ||
    req.headers.has("x-user-permissions") ||
    req.headers.has("x-request-path") ||
    req.headers.has(URL_LOCALE_HEADER);

  if (!rewriteTarget && policy.access === "public" && policy.kind === "page" && policy.zone !== "owner" && !hasSpoofableHeader) {
    return NextResponse.next();
  }
  if (policy.access === "public") {
    const nextRes = rewriteTarget
      ? NextResponse.rewrite(rewriteTarget, { request: { headers } })
      : NextResponse.next({ request: { headers } });
    return applyZoneHeaders(nextRes, policy);
  }

  // 3. Stateful session + real-time ban check
  const sessionOut: { refreshed?: { token: string; expiresAt: number } } = {};
  const user = await getSessionUser(req, sessionOut);
  const withCookie = (res: NextResponse): NextResponse => applyZoneHeaders(applyRefreshedSessionCookie(res, sessionOut), policy);
  const resolveLoginTarget = (): string => {
    const base = policy.loginPath ?? ACCOUNT_LOGIN_PATH;
    return base === ACCOUNT_LOGIN_PATH && localePrefix ? `${localePrefix}${ACCOUNT_LOGIN_PATH}` : base;
  };

  if (!user) {
    if (policy.kind === "page") {
      const loginUrl = new URL(resolveLoginTarget(), req.url);
      loginUrl.searchParams.set("redirect", `${pathname}${req.nextUrl.search}`);
      return applyZoneHeaders(NextResponse.redirect(loginUrl), policy);
    }
    return NextResponse.json({ success: false, error: "Authentication required." }, { status: 401 });
  }
  if (user.banned) {
    if (policy.kind === "page") return withCookie(NextResponse.redirect(new URL(resolveLoginTarget(), req.url)));
    return withCookie(NextResponse.json({ success: false, error: user.banReason ?? "Account suspended." }, { status: 403 }));
  }

  // 4. Granular capability check
  if (policy.access !== "authenticated" && !hasPermission(user.permissions, policy.access)) {
    if (policy.kind === "page") return withCookie(NextResponse.redirect(new URL(resolveLoginTarget(), req.url)));
    const label = Array.isArray(policy.access) ? policy.access.join(", ") : policy.access;
    return withCookie(NextResponse.json({ success: false, error: `Insufficient permissions (${label}).` }, { status: 403 }));
  }

  // 5. Verified downstream headers
  headers.set("x-user-id", headerSafeValue(user.id));
  headers.set("x-user-name", headerSafeValue(user.name));
  headers.set("x-user-permissions", user.permissions.join(","));

  const verifiedRes = rewriteTarget
    ? NextResponse.rewrite(rewriteTarget, { request: { headers } })
    : NextResponse.next({ request: { headers } });
  return withCookie(verifiedRes);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|(?!api/|cockpit|account|studio|login).*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|mp3|woff2?|ttf|css|js|map)$).*)",
  ],
};
