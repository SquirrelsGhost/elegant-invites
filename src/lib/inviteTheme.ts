import type { CSSProperties } from "react";
import type { InviteExperienceData } from "@/types/invite.types";

export const INVITE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function relativeLuminance(hex: string): number {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!match) return 0;
  const value = parseInt(match[1], 16);
  const channels = [(value >> 16) & 255, (value >> 8) & 255, value & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

/** Text colour with the better contrast on top of the template accent. */
export function readableOnAccent(accentHex: string): string {
  return relativeLuminance(accentHex) > 0.3 ? "#17130E" : "#FFFFFF";
}

/** Exposes a template palette to the `.inv-*` styles in globals.css. */
export function buildInviteThemeVars(data: InviteExperienceData): CSSProperties {
  return {
    "--inv-surface": data.palette.surface,
    "--inv-ink": data.palette.ink,
    "--inv-accent": data.palette.accent,
    "--inv-border": data.palette.border,
    "--inv-env": data.envelopeBg,
    "--inv-wax": data.waxColor,
    "--inv-on-accent": readableOnAccent(data.palette.accent),
  } as CSSProperties;
}
