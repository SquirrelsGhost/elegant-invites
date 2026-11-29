import type { CSSProperties } from "react";

/** Sapphire night and ivory plaster palettes for the Alhambra Sapphire experience. */
export const NIGHT_VARS = {
  "--inv-surface": "#0B1634",
  "--inv-ink": "#F3EBDA",
  "--inv-accent": "#E0B872",
  "--inv-on-accent": "#0B1634",
  "--inv-env": "#0B1634",
  "--inv-wax": "#C99A52",
} as CSSProperties;

export const PLASTER_VARS = {
  "--inv-surface": "#F8F3E8",
  "--inv-ink": "#13204A",
  "--inv-accent": "#1F3F8F",
  "--inv-on-accent": "#FFFFFF",
} as CSSProperties;

/** Dress-code swatches: sapphire, turquoise glaze, lantern gold. */
export const ALHAMBRA_SWATCHES = ["#1B3A8C", "#2FA6A0", "#E0B872"] as const;
