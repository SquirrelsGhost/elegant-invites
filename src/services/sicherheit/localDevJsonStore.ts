import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { isStrictRuntime } from "@/lib/sicherheit/hmacKey";
import type { CustomerAccount } from "@/types/auth.types";
import type { InvitationRecord, RsvpSubmission } from "@/types/invite.types";
import type { AddonId, CustomRequestRecord, OrderKind } from "@/types/upsell.types";

export interface LocalOrderRecord {
  orderId: string;
  userId: string | null;
  canonicalEmail: string | null;
  customerEmail: string | null;
  tier: string;
  orderKind?: OrderKind;
  addons?: AddonId[];
  templateSlug: string | null;
  invitationId: string | null;
  paymentIntentId: string | null;
  invoiceUrl: string | null;
  upgradedFromOrderId: string | null;
  amountCents: number;
  currency: string;
  status: "paid" | "refunded" | "upgraded";
  createdAt: string;
}

export interface LocalAuthTokenRecord {
  tokenHash: string;
  userId: string;
  purpose: "verify_email" | "reset_password";
  expiresAt: string;
  usedAt: string | null;
  createdAt: string;
}

export interface LocalPhotoRecord {
  id: string;
  inviteSlug: string;
  guestName: string;
  caption: string | null;
  mimeType: string;
  sizeBytes: number;
  width: number | null;
  height: number | null;
  imageBase64: string;
  createdAt: string;
}

export interface LocalDevVaultState {
  accounts: Record<string, CustomerAccount>;
  orders: Record<string, LocalOrderRecord>;
  rsvps: Record<string, RsvpSubmission>;
  invitations: Record<string, InvitationRecord>;
  authTokens: Record<string, LocalAuthTokenRecord>;
  photos: Record<string, LocalPhotoRecord>;
  customRequests: Record<string, CustomRequestRecord>;
}

const STORE_KEY = Symbol.for("elegant-invites.localDevVault.state");
const holder = globalThis as typeof globalThis & { [STORE_KEY]?: LocalDevVaultState };
const DEV_FILE_PATH = join(process.cwd(), "data", "local-dev-vault.json");
const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

function sanitizeRecordMap<T>(raw: unknown): Record<string, T> {
  const clean = Object.create(null) as Record<string, T>;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return clean;
  for (const [key, value] of Object.entries(raw)) {
    if (!FORBIDDEN_KEYS.has(key) && value && typeof value === "object" && !Array.isArray(value)) {
      clean[key] = value as T;
    }
  }
  return clean;
}

function createEmptyState(): LocalDevVaultState {
  return {
    accounts: Object.create(null) as Record<string, CustomerAccount>,
    orders: Object.create(null) as Record<string, LocalOrderRecord>,
    rsvps: Object.create(null) as Record<string, RsvpSubmission>,
    invitations: Object.create(null) as Record<string, InvitationRecord>,
    authTokens: Object.create(null) as Record<string, LocalAuthTokenRecord>,
    photos: Object.create(null) as Record<string, LocalPhotoRecord>,
    customRequests: Object.create(null) as Record<string, CustomRequestRecord>,
  };
}

function sanitizeState(raw: Partial<LocalDevVaultState> | null | undefined): LocalDevVaultState {
  if (!raw || typeof raw !== "object") return createEmptyState();
  return {
    accounts: sanitizeRecordMap<CustomerAccount>(raw.accounts),
    orders: sanitizeRecordMap<LocalOrderRecord>(raw.orders),
    rsvps: sanitizeRecordMap<RsvpSubmission>(raw.rsvps),
    invitations: sanitizeRecordMap<InvitationRecord>(raw.invitations),
    authTokens: sanitizeRecordMap<LocalAuthTokenRecord>(raw.authTokens),
    photos: sanitizeRecordMap<LocalPhotoRecord>(raw.photos),
    customRequests: sanitizeRecordMap<CustomRequestRecord>(raw.customRequests),
  };
}

function loadInitialState(): LocalDevVaultState {
  if (isStrictRuntime()) return createEmptyState();
  try {
    if (!existsSync(DEV_FILE_PATH)) return createEmptyState();
    const parsed = JSON.parse(readFileSync(DEV_FILE_PATH, "utf8")) as Partial<LocalDevVaultState>;
    return sanitizeState(parsed);
  } catch {
    return createEmptyState();
  }
}

export function readLocalDevVault(): LocalDevVaultState {
  holder[STORE_KEY] ??= loadInitialState();
  return holder[STORE_KEY];
}

export function writeLocalDevVault(next: LocalDevVaultState): void {
  const clean = sanitizeState(next);
  holder[STORE_KEY] = clean;
  if (isStrictRuntime()) return;
  try {
    mkdirSync(dirname(DEV_FILE_PATH), { recursive: true });
    writeFileSync(DEV_FILE_PATH, JSON.stringify(clean, null, 2), "utf8");
  } catch {
    // Graceful no-op on read-only filesystems; sanitized in-memory state remains active.
  }
}
