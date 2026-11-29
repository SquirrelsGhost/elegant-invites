// Needs a scroll-driven motion value to draw the arcade and light its lamps
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import DrawnStroke, { type LineStroke } from "@/components/invite/kinaSuite/DrawnStroke";

interface RevakArcadeProps {
  progress: MotionValue<number>;
}

const column = (c: number) =>
  `M${c - 7} 268V158M${c + 7} 268V158M${c - 12} 158H${c + 12}M${c - 9} 150H${c + 9}M${c - 12} 158L${c - 9} 150M${c + 12} 158L${c + 9} 150M${c - 11} 268h22`;
const cypress = (x: number, top: number) => `M${x} 290C${x - 14} 240 ${x - 9} ${top + 28} ${x} ${top}C${x + 9} ${top + 28} ${x + 14} 240 ${x} 290`;

const STROKES: readonly LineStroke[] = [
  { d: "M0 290H1000M210 290V278H790V290M230 278V268H770V278", from: 0, to: 0.3 },
  { d: `${cypress(110, 150)} ${cypress(150, 176)} ${cypress(850, 168)} ${cypress(892, 144)}`, from: 0.04, to: 0.4, faint: true },
  { d: [250, 410, 590, 750].map(column).join(" "), from: 0.12, to: 0.5 },
  { d: "M259 150C259 110 300 92 330 76C360 92 401 110 401 150M599 150C599 110 640 92 670 76C700 92 741 110 741 150", from: 0.26, to: 0.62 },
  { d: "M419 150C419 104 466 80 500 56C534 80 581 104 581 150", from: 0.32, to: 0.68 },
  { d: "M236 150V44H764V150M222 44H778M228 36H772", from: 0.4, to: 0.76 },
  { d: "M292 36A38 30 0 0 1 368 36M330 6V-4M632 36A38 30 0 0 1 708 36M670 6V-4M452 36A48 40 0 0 1 548 36M500 -4V-18M495 -22a6 6 0 1 0 8 -5", from: 0.5, to: 0.86 },
  { d: "M330 76V112M670 76V112M500 56V104", from: 0.6, to: 0.8, faint: true },
  {
    d: "M330 112c-9 4 -11 14 -6 22h12c5 -8 3 -18 -6 -22ZM324 134l6 8l6 -8M670 112c-9 4 -11 14 -6 22h12c5 -8 3 -18 -6 -22ZM664 134l6 8l6 -8M500 104c-12 5 -15 19 -8 30h16c7 -11 4 -25 -8 -30ZM492 134l8 11l8 -11",
    from: 0.68,
    to: 0.9,
  },
  { d: "M905 20a24 24 0 1 0 20 38a18 18 0 1 1 -20 -38M70 40v8M66 44h8M180 4v6M177 7h6M820 -10v6M817 -7h6", from: 0.6, to: 1 },
];

const LAMPS = [
  { cx: 330, cy: 124, r: 46 },
  { cx: 500, cy: 120, r: 62 },
  { cx: 670, cy: 124, r: 46 },
] as const;

/** A palace arcade (revak) in one gold line; its three hanging lamps glow once the drawing is complete. */
export default function RevakArcade({ progress }: RevakArcadeProps) {
  const glow = useTransform(progress, [0.82, 1], [0, 1]);

  return (
    <svg viewBox="0 -40 1000 340" className="vc-lineart zb-arcade" aria-hidden="true">
      <defs>
        <radialGradient id="zb-lamp-glow">
          <stop offset="0" stopColor="#ffe9b0" stopOpacity="0.85" />
          <stop offset="0.35" stopColor="#f0c36c" stopOpacity="0.35" />
          <stop offset="1" stopColor="#f0c36c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <motion.g style={{ opacity: glow }}>
        {LAMPS.map((lamp) => (
          <circle key={lamp.cx} className="zb-lamp-glow" cx={lamp.cx} cy={lamp.cy} r={lamp.r} fill="url(#zb-lamp-glow)" />
        ))}
      </motion.g>
      {STROKES.map((stroke) => (
        <DrawnStroke key={stroke.d.slice(0, 28)} stroke={stroke} progress={progress} />
      ))}
    </svg>
  );
}
