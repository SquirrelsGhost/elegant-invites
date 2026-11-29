// Needs a scroll-driven motion value to light the moons one after another
"use client";

import type { CSSProperties } from "react";
import { motion, type MotionValue } from "framer-motion";

interface MoonPhasesProps {
  progress: MotionValue<number>;
}

const f = (n: number) => n.toFixed(1);

/** Lit part of a moon with illuminated fraction `lit` (0..1), bright side on the right. */
function litPath(radius: number, lit: number): string {
  if (lit >= 0.999) return `M0 ${-radius}A${radius} ${radius} 0 0 1 0 ${radius}A${radius} ${radius} 0 0 1 0 ${-radius}Z`;
  const terminator = radius * Math.abs(1 - 2 * lit);
  return `M0 ${-radius}A${radius} ${radius} 0 0 1 0 ${radius}A${f(terminator)} ${radius} 0 0 ${lit < 0.5 ? 0 : 1} 0 ${-radius}Z`;
}

const MOONS = [
  { lit: 0.14, radius: 11, order: 0 },
  { lit: 0.36, radius: 13, order: 1 },
  { lit: 0.68, radius: 15, order: 2 },
  { lit: 1, radius: 21, order: 3.4 },
  { lit: 0.68, radius: 15, order: 2 },
  { lit: 0.36, radius: 13, order: 1 },
  { lit: 0.14, radius: 11, order: 0 },
].map((moon, i) => ({ ...moon, x: 28 + i * 47.3, y: 84 - 52 * (1 - ((i - 3) / 3) ** 2), waning: i > 3 }));

const STARS = [
  [4, 46], [53, 22], [100, 78], [146, 8], [194, 74], [240, 6], [286, 24], [336, 50],
] as const;

/** The moon from crescent to full and back: each phase fills in as guests scroll, the full moon last. */
export default function MoonPhases({ progress }: MoonPhasesProps) {
  return (
    <motion.svg viewBox="0 0 340 112" className="th-moons" aria-hidden="true" style={{ "--b": progress } as unknown as CSSProperties}>
      {STARS.map(([x, y]) => (
        <path key={`${x}-${y}`} className="th-moon-star" d={`M${x} ${y - 4}Q${x} ${y} ${x + 4} ${y}Q${x} ${y} ${x} ${y + 4}Q${x} ${y} ${x - 4} ${y}Q${x} ${y} ${x} ${y - 4}Z`} />
      ))}
      {MOONS.map((moon, i) => (
        <g key={i} transform={`translate(${f(moon.x)} ${f(moon.y)})${moon.waning ? " scale(-1 1)" : ""}`}>
          <circle className="th-moon-rim" r={moon.radius} />
          <path className="th-moon-lit" d={litPath(moon.radius, moon.lit)} style={{ "--i": moon.order } as CSSProperties} />
        </g>
      ))}
    </motion.svg>
  );
}
