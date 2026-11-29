import type { CSSProperties } from "react";

/** Dusk-over-the-dunes and mother-of-pearl palettes for the Desert Pearl experience. */
export const DUSK_VARS = {
  "--inv-surface": "#120F20",
  "--inv-ink": "#FBF3E6",
  "--inv-accent": "#DDBB7C",
  "--inv-on-accent": "#1B1420",
  "--inv-env": "#120F20",
  "--inv-wax": "#C9A465",
} as CSSProperties;

export const PEARL_VARS = {
  "--inv-surface": "#F8F2E8",
  "--inv-ink": "#231C15",
  "--inv-accent": "#A8823F",
  "--inv-on-accent": "#FFFFFF",
} as CSSProperties;

/** Dress-code swatches: pearl, champagne, black tie. */
export const DESERT_SWATCHES = ["#F4EEE2", "#E2C79C", "#16131A"] as const;
