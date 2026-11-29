import type { SuiteFaceKind } from "@/components/home/themes/suiteFaces";

export type ClassicCoverKind = "velvet" | "bosphorus" | "amalfi" | "obsidian" | "atelier";
export type CoverSceneKind = Exclude<SuiteFaceKind, ClassicCoverKind>;

type Frame = Record<string, string | number | (string | number)[]>;

/** One moving part of a cover. Styled by .hx-sc-<kind>-<cls>; `at` and `dur` are seconds. */
export interface CoverPiece {
  cls: string;
  from: Frame;
  to: Frame;
  at: number;
  dur: number;
  times?: number[];
}

const fade = (cls: string, at: number, dur: number): CoverPiece => ({ cls, from: { opacity: 1 }, to: { opacity: 0 }, at, dur });

/** A seal that lifts off first, like the wax seal on the classic covers. */
const seal = (cls: string, to: Frame = { scale: 1.6, rotate: 30 }): CoverPiece => ({
  cls,
  from: { scale: 1, rotate: 0, rotateY: 0, opacity: 1 },
  to: { ...to, opacity: 0 },
  at: 0.26,
  dur: 0.7,
});

const THIRDS = [0, 0.45, 1];

export const COVER_SCENES: Record<CoverSceneKind, readonly CoverPiece[]> = {
  // A flame catches in the dark and the room warms into view
  soiree: [
    fade("room", 1, 1.1),
    { cls: "glow", from: { scale: 0.15, opacity: 0 }, to: { scale: [0.15, 1, 2.4], opacity: [0, 1, 0] }, at: 0.45, dur: 1.7, times: THIRDS },
    { cls: "flame", from: { scale: 0.6, opacity: 0.85 }, to: { scale: [0.6, 1.3, 1.9], opacity: [0.85, 1, 0] }, at: 0.4, dur: 1.5, times: THIRDS },
  ],
  // The red veil is lifted from the middle
  kina: [
    { cls: "veil-l", from: { skewX: 0, x: "0%" }, to: { skewX: [0, -24, -30], x: ["0%", "-24%", "-132%"] }, at: 0.6, dur: 1.5, times: THIRDS },
    { cls: "veil-r", from: { skewX: 0, x: "0%" }, to: { skewX: [0, 24, 30], x: ["0%", "24%", "132%"] }, at: 0.6, dur: 1.5, times: THIRDS },
    seal("coin", { rotateY: 180, scale: 1.25 }),
  ],
  // Wind strips the sand in tongues while the pearl rises to become the moon
  desert: [
    { cls: "sand-a", from: { x: "0%", skewX: 0, opacity: 1 }, to: { x: "120%", skewX: -16, opacity: 0.4 }, at: 0.6, dur: 1.2 },
    { cls: "sand-b", from: { x: "0%", skewX: 0, opacity: 1 }, to: { x: "120%", skewX: -16, opacity: 0.4 }, at: 0.74, dur: 1.2 },
    { cls: "sand-c", from: { x: "0%", skewX: 0, opacity: 1 }, to: { x: "120%", skewX: -16, opacity: 0.4 }, at: 0.88, dur: 1.2 },
    {
      cls: "pearl",
      from: { x: "0%", y: "0%", scale: 1, opacity: 1 },
      to: { x: ["0%", "170%", "214%"], y: ["0%", "-100%", "-119%"], scale: [1, 0.55, 0.44], opacity: [1, 1, 0] },
      at: 0.3,
      dur: 1.6,
      times: [0, 0.75, 1],
    },
  ],
  // The four flaps of the bundle unfold one after another
  bohca: [
    { cls: "flap-t", from: { rotateX: 0 }, to: { rotateX: 118 }, at: 0.62, dur: 1 },
    { cls: "flap-r", from: { rotateY: 0 }, to: { rotateY: 118 }, at: 0.74, dur: 1 },
    { cls: "flap-b", from: { rotateX: 0 }, to: { rotateX: -118 }, at: 0.86, dur: 1 },
    { cls: "flap-l", from: { rotateY: 0 }, to: { rotateY: -118 }, at: 0.98, dur: 1 },
    seal("brooch", { scale: 1.7, rotate: 90 }),
  ],
  // The rose opens ring by ring and the view moves into it
  gul: [
    fade("bg", 1.05, 0.9),
    { cls: "rose-outer", from: { scale: 0.55, rotate: 0, opacity: 0 }, to: { scale: [0.55, 1.25, 3.2], rotate: [0, -24, -50], opacity: [0, 1, 0] }, at: 0.4, dur: 1.7, times: THIRDS },
    { cls: "rose", from: { scale: 1, rotate: 0, opacity: 1 }, to: { scale: [1, 1.5, 5], rotate: [0, 18, 46], opacity: [1, 1, 0] }, at: 0.4, dur: 1.7, times: THIRDS },
  ],
  // The drawn mandala dissolves as the henna stain bleeds across the card
  henna: [
    fade("bg", 1.3, 0.25),
    { cls: "mandala", from: { scale: 1, rotate: 0, opacity: 1 }, to: { scale: 1.5, rotate: 36, opacity: 0 }, at: 0.4, dur: 1 },
    { cls: "stain", from: { scale: 0, opacity: 1 }, to: { scale: [0, 1, 1], opacity: [1, 1, 0] }, at: 0.5, dur: 1.7, times: [0, 0.6, 1] },
  ],
  // The seal breaks and the decree unrolls between its two rods
  ferman: [
    { cls: "half-t", from: { y: "0%" }, to: { y: "-101%" }, at: 0.65, dur: 1.25 },
    { cls: "half-b", from: { y: "0%" }, to: { y: "101%" }, at: 0.65, dur: 1.25 },
    seal("seal", { scale: 1.7, rotate: 24 }),
  ],
  // The balloon lifts off through a white-out of cloud into the morning
  balloon: [
    fade("night", 1.1, 0.8),
    { cls: "cloud", from: { opacity: 0 }, to: { opacity: [0, 1, 0] }, at: 0.7, dur: 1.7, times: [0, 0.4, 1] },
    { cls: "ship", from: { y: "0%", scale: 1 }, to: { y: "-175%", scale: 1.12 }, at: 0.35, dur: 1.7 },
  ],
  // The lamp lights the screen, then the view pushes in through the cloth
  perde: [
    { cls: "room", from: { "--lit": 0, scale: 1, opacity: 1 }, to: { "--lit": [0, 1, 1], scale: [1, 1, 2.7], opacity: [1, 1, 0] }, at: 0.45, dur: 1.9, times: [0, 0.4, 1] },
    seal("seal", { scale: 1.6, rotate: 40 }),
  ],
  // The star lattice falls away from the centre
  alhambra: [
    { cls: "screen", from: { "--r": 0, y: "0%" }, to: { "--r": 1, y: "5%" }, at: 0.6, dur: 1.5 },
    seal("seal", { scale: 1.5, rotate: 90 }),
  ],
  // Watercolour blooms over the pencil sketch and washes the paper away
  peony: [
    { cls: "paper", from: { "--w": 0 }, to: { "--w": 1 }, at: 1, dur: 1.1 },
    { cls: "wash", from: { scale: 0.2, opacity: 0 }, to: { scale: [0.2, 1.2, 2.4], opacity: [0, 0.95, 0] }, at: 0.4, dur: 1.8, times: THIRDS },
    seal("seal", { scale: 1.5 }),
  ],
  // The frost clears in a widening circle
  opaline: [
    { cls: "frost", from: { "--r": 0 }, to: { "--r": 1 }, at: 0.6, dur: 1.5 },
    seal("seal", { scale: 1.5 }),
  ],
};

export function isCoverScene(kind: SuiteFaceKind): kind is CoverSceneKind {
  return kind in COVER_SCENES;
}
