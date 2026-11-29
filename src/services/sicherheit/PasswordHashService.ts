import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const SCRYPT_KEYLEN = 64;
const SCRYPT_OPTS = { N: 16384, r: 8, p: 1, maxmem: 32 * 1024 * 1024 } as const;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;
const MAX_PASSWORD_BYTES = 256;

function scryptAsync(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, SCRYPT_KEYLEN, SCRYPT_OPTS, (err, key) => (err ? reject(err) : resolve(key)));
  });
}

export async function hashPasswordScrypt(password: string): Promise<string> {
  if (typeof password !== "string" || password.length === 0 || Buffer.byteLength(password, "utf8") > MAX_PASSWORD_BYTES) {
    throw new Error("Password length out of bounds.");
  }
  const salt = randomBytes(16);
  const derived = await scryptAsync(password, salt);
  return `scrypt:${salt.toString("hex")}:${derived.toString("hex")}`;
}

export async function verifyPasswordScrypt(password: string, stored: string): Promise<boolean> {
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

export function validatePasswordStrength(
  password: string,
): { ok: true } | { ok: false; errorEn: string; errorDe: string } {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return {
      ok: false,
      errorEn: "Password must be at least 8 characters long.",
      errorDe: "Das Passwort muss mindestens 8 Zeichen lang sein.",
    };
  }
  if (password.length > MAX_PASSWORD_LENGTH || Buffer.byteLength(password, "utf8") > MAX_PASSWORD_BYTES) {
    return {
      ok: false,
      errorEn: "Password must not exceed 128 characters.",
      errorDe: "Das Passwort darf maximal 128 Zeichen lang sein.",
    };
  }
  if (new Set(password).size < 3) {
    return {
      ok: false,
      errorEn: "Please choose a slightly stronger password.",
      errorDe: "Bitte wähle ein sichereres Passwort mit unterschiedlichen Zeichen.",
    };
  }
  return { ok: true };
}
