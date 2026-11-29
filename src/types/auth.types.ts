import type { Permission } from "@/types/permissions.types";

export interface SessionTokenPayload {
  id: string;
  version: number;
  sessionId: string;
  tokenId: string;
  exp: number;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  banned: boolean;
  banReason?: string;
  sessionId: string;
  permissions: Permission[];
}

export interface CustomerAccount {
  id: string;
  name: string;
  email: string;
  canonicalEmail: string;
  passwordHash: string;
  sitzungsVersion: number;
  gesperrtAm?: string;
  banReason?: string;
  permissions: Permission[];
  emailVerifiedAt: string | null;
  createdAt: string;
}

export type AuthLoginResult =
  | { status: "ok"; token: string; expiresAt: number; name: string; userId: string }
  | { status: "totp_required" }
  | { status: "invalid" }
  | { status: "email_taken" }
  | { status: "disposable_email" }
  | { status: "weak_password"; errorEn: string; errorDe: string }
  | { status: "banned"; reason: string }
  | { status: "locked"; retryAfterSeconds: number };
