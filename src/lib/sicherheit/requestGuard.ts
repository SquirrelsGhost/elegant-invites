import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isStrictRuntime } from "@/lib/sicherheit/hmacKey";

const PROD_ORIGINS = new Set<string>([
  "https://elegant-invites.com",
  "https://www.elegant-invites.com",
]);

const HARDENED_BLOCK_HEADERS: Record<string, string> = {
  "Cache-Control": "private, no-store, no-cache, must-revalidate",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Cross-Origin-Resource-Policy": "same-origin",
};

function vercelOrigin(raw: string | undefined): string | null {
  const trimmed = raw?.trim().toLowerCase();
  if (!trimmed) return null;
  const host = trimmed.replace(/^https?:\/\//, "");
  if (!/^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.vercel\.app$/.test(host)) return null;
  return `https://${host}`;
}

function normalizeOrigin(raw: string | null | undefined): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    return parsed.origin.toLowerCase();
  } catch {
    return null;
  }
}

function buildAllowedOrigins(req: NextRequest): Set<string> {
  const allowed = new Set<string>(PROD_ORIGINS);
  const vUrl = vercelOrigin(process.env.VERCEL_URL);
  const vBranch = vercelOrigin(process.env.VERCEL_BRANCH_URL);
  if (vUrl) allowed.add(vUrl);
  if (vBranch) allowed.add(vBranch);
  if (!isStrictRuntime()) {
    allowed.add("http://localhost:3000");
    allowed.add("http://127.0.0.1:3000");
    const host = req.nextUrl.hostname.toLowerCase();
    if (host === "localhost" || host === "127.0.0.1") {
      allowed.add(req.nextUrl.origin.toLowerCase());
    }
  }
  return allowed;
}

export function isTrustedMutationRequest(req: NextRequest, strictOrigin = true): boolean {
  const allowed = buildAllowedOrigins(req);
  const rawOrigin = req.headers.get("origin");
  const normalizedOrigin = normalizeOrigin(rawOrigin);

  const secFetchSite = req.headers.get("sec-fetch-site")?.trim().toLowerCase();
  if (secFetchSite) {
    if (secFetchSite === "none") {
      return normalizedOrigin !== null && allowed.has(normalizedOrigin);
    }
    if (secFetchSite !== "same-origin") {
      return false;
    }
  }

  if (!rawOrigin) {
    return !strictOrigin;
  }
  return normalizedOrigin !== null && allowed.has(normalizedOrigin);
}

export function resolveTrustedOrigin(req: NextRequest): string {
  const allowed = buildAllowedOrigins(req);
  const fromHeader = normalizeOrigin(req.headers.get("origin"));
  if (fromHeader && allowed.has(fromHeader)) return fromHeader;
  const fromNextUrl = normalizeOrigin(req.nextUrl.origin);
  if (fromNextUrl && allowed.has(fromNextUrl)) return fromNextUrl;
  return isStrictRuntime() ? "https://elegant-invites.com" : "http://localhost:3000";
}

export async function readBoundedJsonObject(
  req: Request,
  maxBytes = 32_768,
): Promise<Record<string, unknown> | null> {
  const rawLen = req.headers.get("content-length");
  if (rawLen !== null) {
    const declared = Number(rawLen);
    if (!Number.isFinite(declared) || declared < 0 || declared > maxBytes) return null;
  }
  if (!req.body) return null;

  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        total += value.byteLength;
        if (total > maxBytes) {
          await reader.cancel().catch(() => undefined);
          return null;
        }
        chunks.push(value);
      }
    }
    if (total === 0) return null;
    const combined = Buffer.concat(chunks.map((c) => Buffer.from(c.buffer, c.byteOffset, c.byteLength)));
    const parsed: unknown = JSON.parse(combined.toString("utf8"));
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const clean: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(parsed as Record<string, unknown>)) {
      if (key === "__proto__" || key === "constructor" || key === "prototype") continue;
      clean[key] = val;
    }
    return clean;
  } catch {
    return null;
  }
}

export function hardenedJsonError(error: string, status: number, extraHeaders?: Record<string, string>): NextResponse {
  return NextResponse.json(
    { success: false, error },
    { status, headers: { ...HARDENED_BLOCK_HEADERS, ...extraHeaders } },
  );
}
