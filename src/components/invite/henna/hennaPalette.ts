import type { CSSProperties } from "react";

/** Colour blocks of the Terracotta Henna experience: terracotta, sand and deep henna brown. */
export const TERRACOTTA_VARS = {
  "--inv-surface": "#B4552F",
  "--inv-ink": "#FBF0E0",
  "--inv-accent": "#FBE3C4",
  "--inv-on-accent": "#8C3D1E",
  "--inv-env": "#3B1A10",
  "--inv-wax": "#B4552F",
} as CSSProperties;

export const SAND_VARS = {
  "--inv-surface": "#F3E7D7",
  "--inv-ink": "#3B1A10",
  "--inv-accent": "#B4552F",
  "--inv-on-accent": "#FFFFFF",
} as CSSProperties;

export const HENNA_BROWN_VARS = {
  "--inv-surface": "#34160D",
  "--inv-ink": "#F6E7D2",
  "--inv-accent": "#E9B48A",
  "--inv-on-accent": "#34160D",
} as CSSProperties;

export const HENNA_SWATCHES = ["#B4552F", "#D9A47A", "#F3E7D7", "#6E7B5B"] as const;
