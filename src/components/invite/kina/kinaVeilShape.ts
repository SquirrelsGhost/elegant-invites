/** Geometry of the kına veil: where the hem hangs and how the cloth falls while it is lifted. */
const GATHER = 0.84;

export interface Veil {
  w: number;
  h: number;
  time: number;
  lift: number;
}

export const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
/** How far the veil is raised at horizontal share u: the middle leads, the corners trail. */
export const liftAt = (v: Veil, u: number) => ease(clamp01(v.lift * 1.45 - 0.45 * Math.abs(2 * u - 1) ** 1.3));

export function hemAt(v: Veil, u: number): number {
  const rest = v.h * 0.9 + Math.sin(u * 9 + v.time * 0.7) * 4 + Math.sin(u * 23 - v.time * 0.5) * 2;
  const k = liftAt(v, u);
  return rest * (1 - k) - k * 70;
}

/** Fabric x → screen x: the cloth is gathered at the top and falls open towards the hem. */
export const fall = (v: Veil, x: number, yShare: number) => v.w / 2 + (x - v.w / 2) * (GATHER + (1.04 - GATHER) * yShare);
