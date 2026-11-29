export interface RoseLayer {
  petals: number;
  radius: number;
  /** Scale of the layer while the rose is still a bud. */
  closed: number;
  turn: number;
  fill: string;
  shade: string;
  rim: string;
}

const TONES = ["#F6CBCB", "#F1B7BC", "#EAA0AA", "#E08797", "#D26C82", "#C0506B", "#A83A57"] as const;

function mix(hex: string, target: number, amount: number): string {
  const value = parseInt(hex.slice(1), 16);
  const channel = (shift: number) => Math.round(((value >> shift) & 255) * (1 - amount) + target * amount);
  return `rgb(${channel(16)} ${channel(8)} ${channel(0)})`;
}

const SHAPE: readonly [number, number, number][] = [
  [7, 100, 0],
  [6, 85, 27],
  [6, 70, 55],
  [5, 55, 14],
  [5, 41, 49],
  [4, 28, 20],
  [3, 16, 70],
];

/** Layers of a garden rose seen from above, outermost first. */
export const ROSE_LAYERS: readonly RoseLayer[] = SHAPE.map(([petals, radius, turn], i) => ({
  petals,
  radius,
  turn,
  closed: Math.min(1, 43 / radius + i * 0.045),
  fill: TONES[i],
  shade: mix(TONES[i], 70, 0.42),
  rim: mix(TONES[i], 255, 0.5),
}));

/** One petal growing upwards from the centre: narrow at the base, broad with a soft notch at the lip. */
export function petalPath(radius: number, halfWidth = radius * 0.56): string {
  const r = radius;
  const w = halfWidth;
  const f = (n: number) => n.toFixed(1);
  return (
    `M0 0C${f(-w * 0.6)} ${f(-r * 0.16)} ${f(-w * 1.08)} ${f(-r * 0.78)} ${f(-w * 0.5)} ${f(-r * 0.96)}` +
    `C${f(-w * 0.26)} ${f(-r * 1.03)} ${f(-w * 0.08)} ${f(-r * 1.01)} 0 ${f(-r * 0.95)}` +
    `C${f(w * 0.08)} ${f(-r * 1.01)} ${f(w * 0.26)} ${f(-r * 1.03)} ${f(w * 0.5)} ${f(-r * 0.96)}` +
    `C${f(w * 1.08)} ${f(-r * 0.78)} ${f(w * 0.6)} ${f(-r * 0.16)} 0 0Z`
  );
}
