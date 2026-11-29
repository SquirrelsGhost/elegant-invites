import type { CSSProperties } from "react";

/** The lit screen and the dark curtain of the Hayal Perdesi experience. */
export const SCREEN_VARS = {
  "--inv-surface": "#F8E6BC",
  "--inv-ink": "#2A1410",
  "--inv-accent": "#A63F28",
  "--inv-on-accent": "#FFF6DF",
  "--inv-env": "#1A0F14",
  "--inv-wax": "#B4472E",
} as CSSProperties;

export const CURTAIN_VARS = {
  "--inv-surface": "#1D1016",
  "--inv-ink": "#F8E6BC",
  "--inv-accent": "#E8B04A",
  "--inv-on-accent": "#1D1016",
} as CSSProperties;

export type PuppetKind = "drummer" | "piper" | "lantern";

export interface PuppetKit {
  robe: string;
  sash: string;
  trousers: string;
  hat: string;
  /** Where the hand ends up, in the figure's own coordinates. */
  hand: readonly [number, number];
  child: boolean;
}

export const PUPPET_KITS: Record<PuppetKind, PuppetKit> = {
  drummer: { robe: "#B4372B", sash: "#E8B04A", trousers: "#2F7F7A", hat: "#B4372B", hand: [92, 66], child: false },
  piper: { robe: "#2F7F7A", sash: "#B4372B", trousers: "#E0A23A", hat: "#3B4F9A", hand: [97, 62], child: false },
  lantern: { robe: "#3B4F9A", sash: "#E8B04A", trousers: "#B4372B", hat: "#E0A23A", hand: [90, 76], child: true },
};
