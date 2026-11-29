import type { CSSProperties } from "react";

/** Dawn sky page and the cloud-white reply sheet of the Cappadocia Dawn experience. */
export const DAWN_VARS = {
  "--inv-surface": "#FFF6EC",
  "--inv-ink": "#232B52",
  "--inv-accent": "#C9583F",
  "--inv-on-accent": "#FFFFFF",
  "--inv-env": "#2B3A67",
  "--inv-wax": "#C9583F",
} as CSSProperties;

export const CLOUD_VARS = {
  "--inv-surface": "#FFFDF9",
  "--inv-ink": "#232B52",
  "--inv-accent": "#C9583F",
  "--inv-on-accent": "#FFFFFF",
} as CSSProperties;

export interface BalloonScheme {
  /** Two alternating gore colours. */
  gores: readonly [string, string];
  band: string;
  skirt: string;
}

export const BALLOON_SCHEMES = {
  coral: { gores: ["#E0694C", "#FFF1DC"], band: "#F2B544", skirt: "#2B3A67" },
  teal: { gores: ["#3C9A97", "#FDF0D8"], band: "#E0694C", skirt: "#23535A" },
  mustard: { gores: ["#F0B23F", "#FFF6E6"], band: "#3C6FA8", skirt: "#8A5A20" },
  indigo: { gores: ["#34467F", "#F6C8C0"], band: "#F2B544", skirt: "#1E2A55" },
  blush: { gores: ["#FFF4E4", "#F7C9BD"], band: "#C9583F", skirt: "#C9583F" },
  sky: { gores: ["#5C9BD1", "#FFFFFF"], band: "#F2B544", skirt: "#2F5F8E" },
} as const satisfies Record<string, BalloonScheme>;

export type BalloonSchemeName = keyof typeof BALLOON_SCHEMES;
