// Needs a scroll-driven motion value to draft the building elevation line by line
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface LoftElevationProps {
  progress: MotionValue<number>;
}

interface Stroke {
  d: string;
  from: number;
  to: number;
  faint?: boolean;
}

const TEETH = Array.from({ length: 8 }, (_, i) => `M${140 + i * 60} 150 L${200 + i * 60} 104 V150`).join(" ");
const WINDOWS = Array.from({ length: 8 }, (_, i) => {
  const x = 163 + i * 56;
  return `M${x} 250 V180 H${x + 30} V250 Z M${x + 15} 180 V250 M${x} 215 H${x + 30}`;
}).join(" ");

const STROKES: readonly Stroke[] = [
  { d: "M40 270 H960", from: 0, to: 0.3 },
  { d: "M140 270 V150 H620 V270", from: 0.08, to: 0.4 },
  { d: TEETH, from: 0.2, to: 0.6 },
  { d: WINDOWS, from: 0.3, to: 0.75, faint: true },
  { d: "M660 270 V70 H760 V270 M660 100 H760 M690 70 V46 H730 V70 M690 130 h40 v30 h-40 Z M690 190 h40 v30 h-40 Z", from: 0.35, to: 0.8 },
  { d: "M780 270 V190 H900 V270 M820 270 V220 H860 V270 M780 204 H900", from: 0.45, to: 0.85 },
  { d: "M140 300 H620 M140 292 V308 M620 292 V308 M930 70 V270 M922 70 H938 M922 270 H938 M660 300 H760 M660 292 V308 M760 292 V308", from: 0.55, to: 0.95, faint: true },
  { d: "M66 96 m-24 0 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 M66 60 V132 M30 96 H102 M66 60 L60 74 M66 60 L72 74", from: 0.6, to: 1, faint: true },
  { d: "M512 270 V249 M512 245 a3.2 3.2 0 1 0 0.1 0 M526 270 V249 M526 245 a3.2 3.2 0 1 0 0.1 0 M512 257 H526", from: 0.75, to: 1 },
];

function DrawnStroke({ stroke, progress }: { stroke: Stroke; progress: MotionValue<number> }) {
  const pathLength = useTransform(progress, [stroke.from, stroke.to], [0, 1], { clamp: true });
  const opacity = useTransform(progress, [stroke.from, stroke.from + 0.04], [0, stroke.faint ? 0.45 : 1]);
  return <motion.path d={stroke.d} style={{ pathLength, opacity }} />;
}

/** Architect's elevation of the loft: shed roof, tall windows, tower, dimension lines, and two small figures. */
export default function LoftElevation({ progress }: LoftElevationProps) {
  return (
    <svg viewBox="0 0 1000 330" className="am-elevation" aria-hidden="true">
      {STROKES.map((stroke) => (
        <DrawnStroke key={stroke.d.slice(0, 24)} stroke={stroke} progress={progress} />
      ))}
    </svg>
  );
}
