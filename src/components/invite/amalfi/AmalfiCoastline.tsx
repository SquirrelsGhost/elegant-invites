// Needs a scroll-driven motion value to draw the coast and sail the boat
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface AmalfiCoastlineProps {
  progress: MotionValue<number>;
}

interface Stroke {
  d: string;
  from: number;
  to: number;
  faint?: boolean;
}

const RIDGE: readonly (readonly [number, number])[] = [
  [0, 262], [60, 214], [120, 196], [170, 150], [230, 128], [300, 84], [360, 70],
  [430, 96], [500, 120], [560, 168], [640, 196], [700, 232], [760, 262],
];

function ridgeY(x: number): number {
  for (let i = 1; i < RIDGE.length; i += 1) {
    const [x0, y0] = RIDGE[i - 1];
    const [x1, y1] = RIDGE[i];
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return 262;
}

const house = (x: number, drop: number, w: number, h: number) => {
  const base = ridgeY(x + w / 2) + drop;
  return `M${x} ${base} v${-h} h${w} v${h} M${x + w / 2} ${base - h + 7} v7`;
};

const cypress = (x: number, drop: number, h: number) => {
  const y = ridgeY(x) + drop;
  return `M${x} ${y} C${x - 8} ${y - h * 0.4} ${x - 4} ${y - h * 0.85} ${x} ${y - h} C${x + 4} ${y - h * 0.85} ${x + 8} ${y - h * 0.4} ${x} ${y}`;
};

const STROKES: readonly Stroke[] = [
  { d: "M0 262 H1000", from: 0, to: 0.35 },
  { d: `M${RIDGE.map(([x, y]) => `${x} ${y}`).join(" L")}`, from: 0.05, to: 0.5 },
  { d: [house(92, 30, 30, 22), house(128, 44, 26, 26), house(160, 62, 34, 24), house(204, 60, 28, 28), house(240, 84, 32, 24)].join(" "), from: 0.2, to: 0.6 },
  { d: [house(286, 92, 30, 26), house(330, 120, 36, 24), house(560, 44, 30, 22), house(604, 34, 34, 24), house(652, 24, 28, 20)].join(" "), from: 0.3, to: 0.7 },
  { d: "M398 196 V160 H470 V196 M406 160 A28 28 0 0 1 462 160 M434 132 V118 M429 123 H439 M414 196 V178 a8 8 0 0 1 16 0 V196", from: 0.35, to: 0.75 },
  { d: "M482 204 V118 H506 V204 M478 118 H510 M482 138 H506 M486 118 L494 98 L502 118 M494 98 V90", from: 0.4, to: 0.8 },
  { d: [cypress(216, 6, 44), cypress(318, 8, 50), cypress(376, 10, 40), cypress(532, 6, 46), cypress(626, 6, 36)].join(" "), from: 0.45, to: 0.85, faint: true },
  { d: "M848 262 A50 50 0 0 1 948 262 M898 196 V184 M846 212 L838 203 M950 212 L958 203 M824 248 H812 M972 248 H984", from: 0.55, to: 0.95 },
  { d: "M40 284 q20 -8 40 0 t40 0 t40 0 M330 298 q20 -8 40 0 t40 0 t40 0 t40 0 M640 282 q20 -8 40 0 t40 0 t40 0 M858 278 H938 M872 290 H924 M886 302 H910", from: 0.6, to: 1, faint: true },
];

function DrawnStroke({ stroke, progress }: { stroke: Stroke; progress: MotionValue<number> }) {
  const pathLength = useTransform(progress, [stroke.from, stroke.to], [0, 1], { clamp: true });
  const opacity = useTransform(progress, [stroke.from, stroke.from + 0.04], [0, stroke.faint ? 0.55 : 1]);
  return <motion.path d={stroke.d} style={{ pathLength, opacity }} />;
}

/** The Amalfi coast in one line: terraced houses, the tiled dome, cypresses and the sun meeting the sea. */
export default function AmalfiCoastline({ progress }: AmalfiCoastlineProps) {
  const boatX = useTransform(progress, [0, 1], [60, 780]);
  const boatOpacity = useTransform(progress, [0.3, 0.45], [0, 1]);

  return (
    <svg viewBox="0 0 1000 320" className="vc-lineart ab-coast" aria-hidden="true">
      {STROKES.map((stroke) => (
        <DrawnStroke key={stroke.d.slice(0, 28)} stroke={stroke} progress={progress} />
      ))}
      <motion.g style={{ x: boatX, opacity: boatOpacity }}>
        <path className="ab-boat" d="M0 290 h46 l-8 11 h-30 z M22 290 V244 L46 284 H22 M22 252 L5 284 H22" />
      </motion.g>
    </svg>
  );
}
