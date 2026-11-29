/**
 * Card "faces" for suites that have a bespoke guest experience under components/invite.
 * A face paints the card in that experience's own look instead of the flat template palette.
 * To add one: add the slug here (or in suiteFacesExtra) and a matching art component in SuiteFaceArt.
 */
import { EXTRA_SUITE_FACES } from "@/components/home/themes/suiteFacesExtra";

export type SuiteFaceKind =
  | "velvet"
  | "bosphorus"
  | "amalfi"
  | "obsidian"
  | "atelier"
  | "soiree"
  | "kina"
  | "desert"
  | "bohca"
  | "gul"
  | "henna"
  | "ferman"
  | "balloon"
  | "perde"
  | "alhambra"
  | "peony"
  | "opaline";

export interface SuiteFace {
  kind: SuiteFaceKind;
  ink: string;
  accent: string;
  onAccent: string;
  frame: string;
  /** Gradient class for the hosts' names (pairs with .hx-foil-text). */
  nameClass: string;
}

const SUITE_FACES: Readonly<Record<string, SuiteFace>> = {
  "velvet-champagne-wedding": {
    kind: "velvet",
    ink: "#F4E9D0",
    accent: "#D2B071",
    onAccent: "#1C140C",
    frame: "rgba(201, 164, 101, 0.5)",
    nameClass: "hx-name-gold",
  },
  "istanbul-imperial-sunnet": {
    kind: "bosphorus",
    ink: "#F3ECD6",
    accent: "#D6B470",
    onAccent: "#0A221D",
    frame: "rgba(210, 174, 106, 0.5)",
    nameClass: "hx-name-gold",
  },
  "amalfi-botanical-wedding": {
    kind: "amalfi",
    ink: "#1B2A1F",
    accent: "#4D6946",
    onAccent: "#FFFFFF",
    frame: "rgba(90, 116, 82, 0.45)",
    nameClass: "hx-name-leaf",
  },
  "obsidian-gold-engagement": {
    kind: "obsidian",
    ink: "#F6F0E4",
    accent: "#D4AF6A",
    onAccent: "#0C0A09",
    frame: "rgba(212, 175, 106, 0.5)",
    nameClass: "hx-name-gold",
  },
  "atelier-minimal-wedding": {
    kind: "atelier",
    ink: "#121212",
    accent: "#736B62",
    onAccent: "#FFFFFF",
    frame: "rgba(18, 18, 18, 0.85)",
    nameClass: "hx-name-swiss",
  },
};

export function getSuiteFace(slug: string): SuiteFace | null {
  return SUITE_FACES[slug] ?? EXTRA_SUITE_FACES[slug] ?? null;
}
