const f = (n: number) => n.toFixed(1);
const polar = (radius: number, deg: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return `${f(Math.cos(rad) * radius)} ${f(Math.sin(rad) * radius)}`;
};
const circle = (radius: number) => `M${f(-radius)} 0a${f(radius)} ${f(radius)} 0 1 0 ${f(radius * 2)} 0a${f(radius)} ${f(radius)} 0 1 0 ${f(-radius * 2)} 0`;
const each = (count: number, draw: (deg: number) => string, offset = 0) => Array.from({ length: count }, (_, i) => draw((360 / count) * i + offset)).join("");

/** Pointed petal between two radii. */
const lancet = (r0: number, r1: number, half: number) => (deg: number) =>
  `M${polar(r0, deg - half)}Q${polar((r0 + r1) * 0.53, deg - half * 0.95)} ${polar(r1, deg)}Q${polar((r0 + r1) * 0.53, deg + half * 0.95)} ${polar(r0, deg + half)}`;
/** Round scallop sitting on a circle. */
const scallop = (r0: number, half: number, bulge: number) => (deg: number) => `M${polar(r0, deg - half)}Q${polar(r0 + bulge, deg)} ${polar(r0, deg + half)}`;
const dot = (radius: number, size: number) => (deg: number) => {
  const [x, y] = polar(radius, deg).split(" ").map(Number);
  return `M${f(x - size)} ${f(y)}a${size} ${size} 0 1 0 ${size * 2} 0a${size} ${size} 0 1 0 ${-size * 2} 0`;
};
const ray = (r0: number, r1: number) => (deg: number) => `M${polar(r0, deg)}L${polar(r1, deg)}`;

export interface HennaRing {
  d: string;
  /** Length of the longest stroke in the ring; every stroke of a ring is piped at the same time. */
  len: number;
  /** Rings that belong to the seal are visible before the guest taps. */
  seal: boolean;
  dotted?: boolean;
}

/** A henna medallion as concentric rings, innermost first; it is piped outwards ring by ring. */
export const HENNA_RINGS: readonly HennaRing[] = [
  { d: circle(4) + each(8, lancet(6, 24, 16)), len: 46, seal: true },
  { d: circle(28) + each(16, scallop(28, 11.25, 7)), len: 180, seal: true },
  { d: circle(40), len: 0, seal: true, dotted: true },
  { d: each(12, lancet(46, 80, 15)) + each(12, lancet(52, 70, 7)), len: 92, seal: false },
  { d: circle(84) + circle(89), len: 564, seal: false },
  { d: each(24, scallop(89, 7.5, 9)) + each(24, dot(93.5, 1.4)), len: 34, seal: false },
  { d: each(16, lancet(104, 140, 11.25)) + each(16, ray(112, 128)) + each(16, dot(146, 1.8), 0), len: 96, seal: false },
  { d: circle(152), len: 0, seal: false, dotted: true },
  { d: each(32, scallop(158, 5.6, 8)), len: 42, seal: false },
  { d: each(8, lancet(170, 214, 9)) + each(8, lancet(170, 196, 5), 22.5) + each(8, dot(220, 2.2)) + each(8, dot(202, 1.6), 22.5), len: 112, seal: false },
];
