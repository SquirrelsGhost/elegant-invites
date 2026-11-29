import type { CSSProperties } from "react";

/** Pastel light and clear-glass palettes for the Opaline Aura experience. */
export const AURA_VARS = {
  "--inv-surface": "#F4F1FB",
  "--inv-ink": "#1F1B3A",
  "--inv-accent": "#6B5BD6",
  "--inv-on-accent": "#FFFFFF",
  "--inv-env": "#2A2550",
  "--inv-wax": "#8C7BE8",
} as CSSProperties;

export const GLASS_VARS = {
  "--inv-surface": "#FFFFFF",
  "--inv-ink": "#1F1B3A",
  "--inv-accent": "#6B5BD6",
  "--inv-on-accent": "#FFFFFF",
} as CSSProperties;

/** Dress-code swatches: lilac, rose, peach, sky. */
export const OPALINE_SWATCHES = ["#C9B8FF", "#FFB8DC", "#FFCFB8", "#B6E2FF"] as const;
