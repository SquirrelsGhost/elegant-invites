import { DISPOSABLE_DOMAINS } from "@/lib/sicherheit/disposableDomains";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/;
const DISPOSABLE_KEYWORD =
  /(tempmail|trashmail|wegwerf|10minutemail|guerrillamail|mailinator|throwaway|fakeinbox|burnermail|spambox|disposable|yopmail|sharklasers)/i;

const GMAIL_ALIASES = new Set(["gmail.com", "googlemail.com"]);

/**
 * Canonicalizes an e-mail address according to Pycie Global Auth Standard:
 * - NFKC normalization + lowercase
 * - Strips `+tag` sub-addressing
 * - Normalizes `googlemail.com` -> `gmail.com` and removes Gmail local-part dots
 */
export function canonicalizeEmail(raw: string): string | null {
  const cleaned = raw.normalize("NFKC").trim().toLowerCase();
  if (!cleaned || cleaned.length > 254 || !EMAIL_PATTERN.test(cleaned)) return null;

  const atIndex = cleaned.lastIndexOf("@");
  if (atIndex <= 0) return null;

  let local = cleaned.slice(0, atIndex);
  let domain = cleaned.slice(atIndex + 1);

  const plusIndex = local.indexOf("+");
  if (plusIndex > 0) {
    local = local.slice(0, plusIndex);
  }

  if (GMAIL_ALIASES.has(domain)) {
    domain = "gmail.com";
    local = local.replace(/\./g, "");
  }

  if (!local || !domain) return null;
  return `${local}@${domain}`;
}

export function isBlockedDisposableEmail(email: string): boolean {
  const domain = email.split("@")[1]?.toLowerCase() ?? "";
  if (!domain) return true;
  const parts = domain.split(".");
  for (let i = 0; i <= parts.length - 2; i++) {
    if (DISPOSABLE_DOMAINS.has(parts.slice(i).join("."))) return true;
  }
  return DISPOSABLE_KEYWORD.test(domain);
}
