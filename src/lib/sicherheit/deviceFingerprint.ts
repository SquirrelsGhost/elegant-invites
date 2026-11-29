import { createHash } from "node:crypto";

const HW_FINGERPRINT_PATTERN = /^HW-[0-9a-f]{32}$/;

export function isValidHardwareFingerprint(value: unknown): value is string {
  return typeof value === "string" && HW_FINGERPRINT_PATTERN.test(value);
}

export function hashDeviceFingerprint(fingerprint: string | null | undefined): string {
  if (!fingerprint || !isValidHardwareFingerprint(fingerprint)) return "";
  return createHash("sha256").update(`ei-hw:${fingerprint}`, "utf8").digest("hex").slice(0, 32);
}
