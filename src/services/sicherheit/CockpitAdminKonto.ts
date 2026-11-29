import { scrypt, timingSafeEqual } from "node:crypto";
import { canonicalizeEmail } from "@/lib/sicherheit/canonicalEmail";
import { constantTimeEqualText } from "@/lib/sicherheit/hmacKey";
import { decodeBase32 } from "@/lib/sicherheit/totp";
import type { Permission } from "@/types/permissions.types";

export const COCKPIT_ADMIN_ID = "cockpit-admin";
const SCRYPT_KEYLEN = 64;
const SCRYPT_OPTS = { N: 16384, r: 8, p: 1, maxmem: 32 * 1024 * 1024 } as const;
const MAX_PASSWORD_BYTES = 256;

export interface CockpitAdminConfig {
  id: string;
  name: string;
  email: string;
  emails: string[];
  passwordHash: string;
  totpSecret: string | null;
  totpInvalid: boolean;
  sitzungsVersion: number;
  permissions: Permission[];
}

export function getCockpitTotpSecret(): string | null {
  const raw = process.env.COCKPIT_TOTP_SECRET?.trim();
  if (!raw) return null;
  return decodeBase32(raw) ? raw : null;
}

export function getCockpitAdminConfig(): CockpitAdminConfig | null {
  const emails = [
    ...new Set(
      (process.env.COCKPIT_ADMIN_EMAIL ?? "")
        .split(",")
        .map((entry) => canonicalizeEmail(entry) ?? entry.trim().toLowerCase())
        .filter(Boolean),
    ),
  ];
  const passwordHash = process.env.COCKPIT_ADMIN_PASSWORD_HASH?.trim();
  if (emails.length === 0 || !passwordHash?.startsWith("scrypt:")) return null;
  const rawTotp = process.env.COCKPIT_TOTP_SECRET?.trim();
  const decodedTotp = rawTotp ? decodeBase32(rawTotp) : null;
  return {
    id: COCKPIT_ADMIN_ID,
    name: process.env.COCKPIT_ADMIN_NAME?.trim() || "Emre Ak",
    email: emails[0],
    emails,
    passwordHash,
    totpSecret: decodedTotp && rawTotp ? rawTotp : null,
    totpInvalid: Boolean(rawTotp && !decodedTotp),
    sitzungsVersion: Number(process.env.COCKPIT_SESSION_VERSION) || 1,
    permissions: ["cockpit:*", "invites:*"],
  };
}

function scryptAsync(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, SCRYPT_KEYLEN, SCRYPT_OPTS, (err, key) => (err ? reject(err) : resolve(key)));
  });
}

export async function verifyCockpitPassword(password: string, stored: string): Promise<boolean> {
  const [scheme, saltHex, hashHex] = stored.split(":");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const salt = Buffer.from(saltHex, "hex");
  const expected = Buffer.from(hashHex, "hex");
  if (salt.length === 0 || expected.length !== SCRYPT_KEYLEN) return false;

  if (
    typeof password !== "string" ||
    password.length === 0 ||
    Buffer.byteLength(password, "utf8") > MAX_PASSWORD_BYTES
  ) {
    await scryptAsync("length-guard-dummy-password", salt);
    return false;
  }

  const actual = await scryptAsync(password, salt);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function sameText(a: string, b: string): boolean {
  return constantTimeEqualText(a, b);
}
