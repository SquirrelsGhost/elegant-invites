// Needs a scroll-driven motion value to draw the pavilion, then light the garlands and open the roses
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import DrawnStroke, { type LineStroke } from "@/components/invite/kinaSuite/DrawnStroke";

interface GardenPavilionProps {
  progress: MotionValue<number>;
}

const column = (x: number) => `M${x - 5} 268V152M${x + 5} 268V152M${x - 9} 152H${x + 9}M${x - 8} 268H${x + 8}`;
const shrub = (x: number, s: number) =>
  `M${x} 290C${x - 22 * s} ${290 - 40 * s} ${x + 12 * s} ${290 - 74 * s} ${x + 46 * s} ${290 - 54 * s}C${x + 66 * s} ${290 - 82 * s} ${x + 112 * s} ${290 - 60 * s} ${x + 100 * s} ${290 - 22 * s}C${x + 116 * s} ${290 - 12 * s} ${x + 112 * s} 290 ${x + 112 * s} 290`;
/** Points along a quadratic curve, used to hang the bulbs on the garland. */
const along = (x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, count: number) =>
  Array.from({ length: count }, (_, i) => {
    const t = (i + 1) / (count + 1);
    return { x: (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t ** 2 * x1, y: (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t ** 2 * y1 + 5 };
  });

const STROKES: readonly LineStroke[] = [
  { d: "M0 290H1000M372 290V279H628V290M388 279V268H612V279", from: 0, to: 0.3 },
  { d: `${shrub(40, 1)} ${shrub(826, 1.05)} ${shrub(236, 0.6)} ${shrub(690, 0.62)}`, from: 0.04, to: 0.42, faint: true },
  { d: [404, 462, 538, 596].map(column).join(" "), from: 0.12, to: 0.5 },
  { d: "M409 172Q433 148 457 172M467 172Q500 142 533 172M543 172Q567 148 591 172M409 240H457M543 240H591M409 268L433 240L457 268M543 268L567 240L591 268", from: 0.24, to: 0.6, faint: true },
  { d: "M386 152H614M380 143H620M380 143C390 96 448 66 500 62C552 66 610 96 620 143", from: 0.3, to: 0.7 },
  { d: "M500 62C478 90 466 118 464 143M500 62C522 90 534 118 536 143M500 62V42M500 42a5 5 0 1 0 0.1 0", from: 0.42, to: 0.78, faint: true },
  { d: "M404 268C390 244 418 226 402 202C390 184 414 170 402 152C394 138 386 140 382 146M596 268C610 244 582 226 598 202C610 184 586 170 598 152C606 138 614 140 618 146", from: 0.46, to: 0.84, className: "gb-vine-line" },
  { d: "M168 290V104M832 290V104M380 143Q270 196 168 108M620 143Q730 196 832 108", from: 0.52, to: 0.9 },
];

const BULBS = [...along(380, 143, 270, 196, 168, 108, 7), ...along(620, 143, 730, 196, 832, 108, 7)];
const BLOOMS = [
  [398, 248], [410, 222], [396, 196], [408, 172], [392, 148], [602, 248], [590, 222], [604, 196], [592, 172], [608, 148], [430, 122], [570, 122], [500, 100],
] as const;

/** A garden pavilion drawn in one line: roses climb its columns and garlands of lights swing out to both sides. */
export default function GardenPavilion({ progress }: GardenPavilionProps) {
  const lights = useTransform(progress, [0.84, 1], [0, 1]);
  const blooms = useTransform(progress, [0.7, 0.95], [0, 1]);

  return (
    <svg viewBox="0 20 1000 290" className="vc-lineart gb-pavilion" aria-hidden="true">
      {STROKES.map((stroke) => (
        <DrawnStroke key={stroke.d.slice(0, 28)} stroke={stroke} progress={progress} />
      ))}
      <motion.g style={{ opacity: blooms }}>
        {BLOOMS.map(([x, y], i) => (
          <circle key={`${x}-${y}`} className="gb-pavilion-bloom" cx={x} cy={y} r={i % 3 === 0 ? 6.5 : 5} />
        ))}
      </motion.g>
      <motion.g style={{ opacity: lights }}>
        {BULBS.map((bulb) => (
          <circle key={bulb.x.toFixed(0)} className="gb-pavilion-bulb" cx={bulb.x.toFixed(1)} cy={bulb.y.toFixed(1)} r="4.6" />
        ))}
      </motion.g>
    </svg>
  );
}
