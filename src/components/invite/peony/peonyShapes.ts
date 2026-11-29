export interface PetalShape {
  d: string;
  rotate: number;
  fill: string;
}

const LAYERS = [
  { count: 8, length: 92, width: 66, fill: "#F8D8DC" },
  { count: 7, length: 70, width: 54, fill: "#F2BFC8" },
  { count: 6, length: 50, width: 42, fill: "#EAA5B3" },
  { count: 5, length: 31, width: 28, fill: "#E08C9E" },
] as const;

/** Leaf pointing away from the flower centre; its base sits at (0, -50). */
export const LEAF_PATH = "M0 -50C17 -66 17 -90 0 -107C-17 -90 -17 -66 0 -50Z";

/** Small deterministic generator so server and client draw the same flower. */
function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A rounded petal with a soft notch at its tip, growing upwards from the origin. */
function petalPath(length: number, width: number): string {
  const w = width / 2;
  const n = (v: number) => v.toFixed(1);
  return (
    `M0 0C${n(-w * 1.1)} ${n(-length * 0.16)} ${n(-w * 1.25)} ${n(-length * 0.8)} ${n(-w * 0.24)} ${n(-length * 0.98)}` +
    `Q0 ${n(-length * 0.9)} ${n(w * 0.24)} ${n(-length * 0.98)}` +
    `C${n(w * 1.25)} ${n(-length * 0.8)} ${n(w * 1.1)} ${n(-length * 0.16)} 0 0Z`
  );
}

/** Petals of a peony seen from above, outer ring first. `layers` below 4 gives a smaller, tighter bud. */
export function buildPeony(layers = 4, seed = 7): PetalShape[] {
  const random = seeded(seed);
  const petals: PetalShape[] = [];
  LAYERS.slice(LAYERS.length - layers).forEach((layer, ring) => {
    const offset = random() * 360;
    for (let i = 0; i < layer.count; i++) {
      const stretch = 0.9 + random() * 0.2;
      petals.push({
        d: petalPath(layer.length * stretch, layer.width * (0.92 + random() * 0.18)),
        rotate: Math.round(offset + (i / layer.count) * 360 + (random() - 0.5) * 16 + ring * 11),
        fill: layer.fill,
      });
    }
  });
  return petals;
}
