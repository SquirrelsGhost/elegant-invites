import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextResponse } from "next/server";
import { sanitizePermissions } from "@/lib/permissions";
import { deriveHmacKey } from "@/lib/sicherheit/hmacKey";
import { COCKPIT_ADMIN_ID, getCockpitAdminConfig } from "@/services/sicherheit/CockpitAdminKonto";
import { CustomerAccountStore } from "@/services/sicherheit/CustomerAccountStore";
import { Sitzungswachdienst } from "@/services/sicherheit/Sitzungswachdienst";
import { sessionCookieOptions } from "@/services/sicherheit/sessionCookie";
import type { SessionTokenPayload, SessionUser } from "@/types/auth.types";
import type { Permission } from "@/types/permissions.types";

export const SESSION_COOKIE_NAME =
  process.env.NODE_ENV === "production" ? "__Host-ei_session" : "ei_session";

interface ResolvedIdentity {
  id: string;
  name: string;
  email: string;
  sitzungsVersion: number;
  gesperrtAm?: string;
  banReason?: string;
  permissions: Permission[];
}

export interface SessionResolution {
  user: SessionUser | null;
  refreshed?: { token: string; expiresAt: number };
  sessionId?: string;
}

async function resolveAccount(id: string): Promise<ResolvedIdentity | undefined> {
  if (id === COCKPIT_ADMIN_ID) {
    const admin = getCockpitAdminConfig();
    return admin ? { ...admin } : undefined;
  }
  const customer = await CustomerAccountStore.findById(id);
  if (!customer) return undefined;
  return {
    id: customer.id,
    name: customer.name,
    email: customer.email,
    sitzungsVersion: customer.sitzungsVersion,
    gesperrtAm: customer.gesperrtAm,
    banReason: customer.banReason,
    permissions: customer.permissions,
  };
}

export function readCookie(req: Request, name: string): string | undefined {
  const raw = req.headers.get("cookie");
  if (!raw) return undefined;
  for (const part of raw.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) {
      try { return decodeURIComponent(v.join("=")); } catch { return undefined; }
    }
  }
  return undefined;
}

export function signSessionToken(payload: SessionTokenPayload): string {
  const key = deriveHmacKey("session");
  if (!key) throw new Error("SESSION_HMAC_SECRET is not configured or too weak.");
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = createHmac("sha256", key).update(encoded, "utf8").digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(rawToken: string | undefined): SessionTokenPayload | null {
  if (!rawToken || !rawToken.includes(".")) return null;
  const [encoded, providedSig] = rawToken.split(".");
  const key = deriveHmacKey("session");
  if (!encoded || !providedSig || !key) return null;

  const expectedSig = createHmac("sha256", key).update(encoded, "utf8").digest("base64url");
  const bufA = Buffer.from(providedSig, "utf8");
  const bufB = Buffer.from(expectedSig, "utf8");
  if (bufA.length !== bufB.length || !timingSafeEqual(bufA, bufB)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as SessionTokenPayload;
    if (!parsed.id || !parsed.sessionId || !parsed.tokenId || typeof parsed.exp !== "number") return null;
    return Date.now() < parsed.exp ? parsed : null;
  } catch {
    return null;
  }
}

export async function resolveSession(req: Request): Promise<SessionResolution> {
  const payload = verifySessionToken(readCookie(req, SESSION_COOKIE_NAME));
  if (!payload) return { user: null };

  const watchdog = await Sitzungswachdienst.pruefeUndAktualisiere(payload.sessionId, payload.tokenId, {
    userAgent: req.headers.get("user-agent") ?? "",
  });
  if (!watchdog.gueltig) return { user: null };

  const account = await resolveAccount(payload.id);
  if (!account || account.sitzungsVersion !== payload.version) {
    await Sitzungswachdienst.widerrufeSitzung(payload.sessionId);
    return { user: null, sessionId: payload.sessionId };
  }

  if (account.gesperrtAm) {
    await Sitzungswachdienst.widerrufeSitzung(payload.sessionId);
    return {
      sessionId: payload.sessionId,
      user: {
        id: account.id,
        name: account.name,
        email: account.email,
        banned: true,
        banReason: account.banReason ?? "Account suspended.",
        sessionId: payload.sessionId,
        permissions: [],
      },
    };
  }

  const refreshed = watchdog.neuesTokenId
    ? { token: signSessionToken({ ...payload, tokenId: watchdog.neuesTokenId }), expiresAt: payload.exp }
    : undefined;

  return {
    refreshed,
    sessionId: payload.sessionId,
    user: {
      id: account.id,
      name: account.name,
      email: account.email,
      banned: false,
      sessionId: payload.sessionId,
      permissions: sanitizePermissions(account.permissions),
    },
  };
}

export async function getSessionUser(
  req: Request,
  out?: { refreshed?: { token: string; expiresAt: number } },
): Promise<SessionUser | null> {
  const res = await resolveSession(req);
  if (out && res.refreshed) out.refreshed = res.refreshed;
  return res.user;
}

export function applyRefreshedSessionCookie<T extends NextResponse>(
  res: T,
  out: { refreshed?: { token: string; expiresAt: number } },
): T {
  if (out.refreshed) {
    res.cookies.set(SESSION_COOKIE_NAME, out.refreshed.token, sessionCookieOptions(out.refreshed.expiresAt));
  }
  return res;
}
