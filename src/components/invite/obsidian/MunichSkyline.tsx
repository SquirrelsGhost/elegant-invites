// Needs a scroll-driven motion value to draw the skyline and send a shooting star across it
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface MunichSkylineProps {
  progress: MotionValue<number>;
}

interface Stroke {
  d: string;
  from: number;
  to: number;
  faint?: boolean;
}

const onionTower = (x: number) =>
  `M${x - 14} 240 V120 H${x + 14} V240 M${x - 14} 120 C${x - 14} 104 ${x - 8} 98 ${x} 92 C${x + 8} 98 ${x + 14} 104 ${x + 14} 120 M${x} 92 V80 M${x - 2} 150 V172 M${x - 14} 190 H${x + 14}`;

const STROKES: readonly Stroke[] = [
  { d: "M0 240 H1000", from: 0, to: 0.35 },
  { d: "M0 190 L70 150 L120 172 L190 120 L250 160 L320 132 L380 170 L460 140 L540 176 L620 128 L700 168 L780 138 L860 172 L930 146 L1000 180", from: 0.05, to: 0.5, faint: true },
  { d: "M30 240 V214 H70 V204 H110 V240 M184 240 V208 L208 194 L232 208 V240 M580 240 V200 H630 V216 H676 V240", from: 0.15, to: 0.5, faint: true },
  { d: "M150 240 V70 M150 70 V50 M138 104 H162 L158 118 H142 Z M144 96 H156", from: 0.2, to: 0.6 },
  { d: "M270 240 V170 H330 V240 M290 170 V130 L300 86 L310 130 V170 M300 86 V72 M276 170 L282 150 L288 170 M312 170 L318 150 L324 170 M292 240 V214 a8 8 0 0 1 16 0 V240", from: 0.3, to: 0.7 },
  { d: `${onionTower(432)} ${onionTower(490)} M446 168 H476 M504 240 V168 L562 150 V240 M522 240 V190 M542 240 V186`, from: 0.35, to: 0.8 },
  { d: "M730 240 V196 H920 V240 M730 196 L825 150 L920 196 M825 150 V240 M777 173 V240 M873 173 V240 M730 218 H920", from: 0.5, to: 0.9 },
  { d: "M884 62 a27 27 0 1 0 24 42 a21 21 0 1 1 -24 -42 M60 60 v8 M56 64 h8 M640 44 v8 M636 48 h8 M360 30 v6 M357 33 h6", from: 0.6, to: 1 },
];

function DrawnStroke({ stroke, progress }: { stroke: Stroke; progress: MotionValue<number> }) {
  const pathLength = useTransform(progress, [stroke.from, stroke.to], [0, 1], { clamp: true });
  const opacity = useTransform(progress, [stroke.from, stroke.from + 0.04], [0, stroke.faint ? 0.45 : 1]);
  return <motion.path d={stroke.d} style={{ pathLength, opacity }} />;
}

/** Munich at night in one gold line: the Alps, the TV tower, town hall, the twin onion domes and a rooftop glasshouse. */
export default function MunichSkyline({ progress }: MunichSkylineProps) {
  const starX = useTransform(progress, [0.45, 0.9], [760, 420]);
  const starY = useTransform(progress, [0.45, 0.9], [18, 92]);
  const starOpacity = useTransform(progress, [0.45, 0.55, 0.8, 0.9], [0, 1, 1, 0]);

  return (
    <svg viewBox="0 0 1000 300" className="vc-lineart og-skyline" aria-hidden="true">
      {STROKES.map((stroke) => (
        <DrawnStroke key={stroke.d.slice(0, 24)} stroke={stroke} progress={progress} />
      ))}
      <motion.g style={{ x: starX, y: starY, opacity: starOpacity }}>
        <path className="og-shooting" d="M0 0 l54 -17" />
      </motion.g>
    </svg>
  );
}
