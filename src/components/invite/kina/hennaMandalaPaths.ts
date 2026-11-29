/** Path builders for the henna medallion. All shapes are centred on 0,0. */
const pt = (r: number, a: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
const TURN = Math.PI * 2;

/** Ring of `n` pointed ogee petals growing from radius r0 to r1; `width` is the share of its slot a petal fills. */
export function petalRing(n: number, r0: number, r1: number, width = 0.9, phase = 0): string {
  const half = (Math.PI / n) * width;
  const belly = r0 + (r1 - r0) * 0.5;
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = phase + (i / n) * TURN - Math.PI / 2;
    d += `M${pt(r0, a - half)}Q${pt(belly, a - half * 1.35)} ${pt(r1, a)}Q${pt(belly, a + half * 1.35)} ${pt(r0, a + half)}`;
  }
  return d;
}

/** Ring of `n` scallops bulging outwards from radius r by `depth`. */
export function scallopRing(n: number, r: number, depth: number, phase = 0): string {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = phase + (i / n) * TURN - Math.PI / 2;
    d += `M${pt(r, a)}Q${pt(r + depth * 2, a + Math.PI / n)} ${pt(r, a + TURN / n)}`;
  }
  return d;
}

/** `n` short spokes between two radii, set between the petals of a ring. */
export function spokeRing(n: number, r0: number, r1: number, phase = 0): string {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = phase + ((i + 0.5) / n) * TURN - Math.PI / 2;
    d += `M${pt(r0, a)}L${pt(r1, a)}`;
  }
  return d;
}

export interface MandalaLayer {
  d: string;
  /** Dotted rings are circles drawn with a round dash. */
  dotted?: number;
  faint?: boolean;
}

const circle = (r: number) => `M${r} 0A${r} ${r} 0 1 1 ${-r} 0A${r} ${r} 0 1 1 ${r} 0`;

/** Layers from the heart outwards, so they can bloom one after the other. Outer radius ≈ 196. */
export const HENNA_MANDALA: readonly MandalaLayer[] = [
  { d: `${circle(5)}${petalRing(8, 7, 26, 0.95)}` },
  { d: `${circle(30)}${circle(33.5)}` },
  { d: petalRing(16, 34, 60, 0.92) + spokeRing(16, 36, 46) },
  { d: circle(66), dotted: 4.6 },
  { d: scallopRing(16, 71, 9) + circle(71) },
  { d: petalRing(32, 82, 101, 0.8), faint: true },
  { d: `${circle(105)}${circle(109)}` },
  { d: circle(115), dotted: 5.2 },
  { d: petalRing(16, 119, 172, 0.94) + petalRing(16, 124, 156, 0.5) },
  { d: petalRing(16, 119, 146, 0.7, Math.PI / 16), faint: true },
  { d: scallopRing(32, 176, 7, Math.PI / 32) },
  { d: circle(192), dotted: 6.3 },
];
