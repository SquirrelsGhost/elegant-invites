import {
  isPublicBlogPath,
  isPublicInviteOgPath,
  isPublicInvitePath,
  isPublicInvitePhotosPath,
  isPublicTemplatePath,
} from "@/lib/seoLocales";
import type { Permission } from "@/types/permissions.types";

export const ACCOUNT_LOGIN_PATH = "/login";
export const COCKPIT_LOGIN_PATH = "/login";

export type RouteAccess = "public" | "authenticated" | Permission | readonly Permission[];

export interface RoutePolicy {
  kind: "page" | "api";
  zone: "public" | "owner";
  access: RouteAccess;
  loginPath?: string;
  webhook?: boolean;
}

const PUBLIC_PAGE: RoutePolicy = { kind: "page", zone: "public", access: "public" };
const PUBLIC_API: RoutePolicy = { kind: "api", zone: "public", access: "public" };
const WEBHOOK_API: RoutePolicy = { kind: "api", zone: "public", access: "public", webhook: true };
const OWNER_PUBLIC_API: RoutePolicy = { kind: "api", zone: "owner", access: "public" };
const OWNER_AUTH_API: RoutePolicy = { kind: "api", zone: "owner", access: "authenticated" };
const COCKPIT_API: RoutePolicy = { kind: "api", zone: "owner", access: "cockpit:*" };

const STUDIO_ITEM_RE = /^\/api\/studio\/invitations\/inv_[a-f0-9]{16}$/;
const STUDIO_RSVPS_RE = /^\/api\/studio\/invitations\/inv_[a-f0-9]{16}\/rsvps$/;
const STUDIO_PHOTOS_RE = /^\/api\/studio\/invitations\/inv_[a-f0-9]{16}\/photos$/;
const PHOTO_FILE_RE = /^\/api\/photos\/file\/ph_[a-f0-9]{16}$/;
const COCKPIT_REQUEST_RE = /^\/api\/cockpit\/requests\/req_[a-f0-9]{16}$/;

const EXACT_PAGE_POLICIES: Record<string, RoutePolicy> = {
  "/": PUBLIC_PAGE,
  "/templates": PUBLIC_PAGE,
  "/blog": PUBLIC_PAGE,
  "/pricing": PUBLIC_PAGE,
  "/legal": PUBLIC_PAGE,
  "/privacy": PUBLIC_PAGE,
  "/terms": PUBLIC_PAGE,
  "/withdrawal": PUBLIC_PAGE,
  "/robots.txt": PUBLIC_PAGE,
  "/sitemap.xml": PUBLIC_PAGE,
  "/llms.txt": PUBLIC_PAGE,
  "/elegant-invites-indexnow-key.txt": PUBLIC_PAGE,
  "/manifest.webmanifest": PUBLIC_PAGE,
  "/icon.svg": PUBLIC_PAGE,
  "/login": { kind: "page", zone: "owner", access: "public" },
  "/forgot-password": { kind: "page", zone: "owner", access: "public" },
  "/reset-password": { kind: "page", zone: "owner", access: "public" },
  "/verify-email": { kind: "page", zone: "owner", access: "public" },
  "/account": {
    kind: "page",
    zone: "owner",
    access: "authenticated",
    loginPath: ACCOUNT_LOGIN_PATH,
  },
  "/studio": {
    kind: "page",
    zone: "owner",
    access: "authenticated",
    loginPath: ACCOUNT_LOGIN_PATH,
  },
  "/studio/preview": {
    kind: "page",
    zone: "owner",
    access: "authenticated",
    loginPath: ACCOUNT_LOGIN_PATH,
  },
  "/cockpit": {
    kind: "page",
    zone: "owner",
    access: "cockpit:*",
    loginPath: COCKPIT_LOGIN_PATH,
  },
};

export function findPolicy(method: string, rawPathname: string): RoutePolicy | null {
  const pathname = rawPathname !== "/" && rawPathname.endsWith("/") ? rawPathname.slice(0, -1) : rawPathname;

  if (method === "GET" || method === "HEAD") {
    if (Object.hasOwn(EXACT_PAGE_POLICIES, pathname)) {
      return EXACT_PAGE_POLICIES[pathname];
    }
    if (
      isPublicTemplatePath(pathname) ||
      isPublicBlogPath(pathname) ||
      isPublicInvitePath(pathname) ||
      isPublicInvitePhotosPath(pathname) ||
      isPublicInviteOgPath(pathname)
    ) {
      return PUBLIC_PAGE;
    }
    if (pathname === "/api/health") return PUBLIC_API;
    if (pathname === "/api/checkout/verify") return PUBLIC_API;
    if (pathname === "/api/photos" || PHOTO_FILE_RE.test(pathname)) return PUBLIC_API;
    if (pathname === "/api/auth/me") return OWNER_PUBLIC_API;
    if (pathname === "/api/account/summary") return OWNER_AUTH_API;
    if (pathname === "/api/cockpit/overview") return COCKPIT_API;
    if (pathname === "/api/studio/invitations") return OWNER_AUTH_API;
    if (STUDIO_ITEM_RE.test(pathname) || STUDIO_RSVPS_RE.test(pathname) || STUDIO_PHOTOS_RE.test(pathname)) {
      return OWNER_AUTH_API;
    }
  }

  if (method === "POST") {
    if (pathname === "/api/webhooks/stripe") return WEBHOOK_API;
    if (
      pathname === "/api/locale" ||
      pathname === "/api/rsvp" ||
      pathname === "/api/checkout" ||
      pathname === "/api/photos" ||
      pathname === "/api/custom-requests" ||
      pathname === "/api/seating-lookup"
    ) {
      return PUBLIC_API;
    }
    if (pathname === "/api/cockpit/post-event-reminders") return COCKPIT_API;
    if (
      pathname === "/api/auth/session" ||
      pathname === "/api/auth/register" ||
      pathname === "/api/auth/verify-email" ||
      pathname === "/api/auth/password-reset/request" ||
      pathname === "/api/auth/password-reset/confirm"
    ) {
      return OWNER_PUBLIC_API;
    }
    if (pathname === "/api/auth/resend-verification" || pathname === "/api/auth/change-password") {
      return OWNER_AUTH_API;
    }
    if (pathname === "/api/studio/invitations") return OWNER_AUTH_API;
  }

  if (method === "PATCH") {
    if (STUDIO_ITEM_RE.test(pathname)) return OWNER_AUTH_API;
    if (COCKPIT_REQUEST_RE.test(pathname)) return COCKPIT_API;
  }

  if (method === "DELETE") {
    if (pathname === "/api/auth/session") return OWNER_PUBLIC_API;
    if (STUDIO_ITEM_RE.test(pathname) || STUDIO_PHOTOS_RE.test(pathname)) return OWNER_AUTH_API;
  }

  return null;
}
