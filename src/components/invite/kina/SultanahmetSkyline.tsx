// Needs a scroll-driven motion value to draw the mosque and send the gulls across the sky
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface SultanahmetSkylineProps {
  progress: MotionValue<number>;
}

interface Stroke {
  d: string;
  from: number;
  to: number;
  faint?: boolean;
}

const GROUND = 270;
/** Slender minaret with a pointed cap and `balconies` galleries. */
const minaret = (x: number, top: number, balconies: number) =>
  `M${x - 5} ${GROUND} V${top + 30} L${x} ${top} L${x + 5} ${top + 30} V${GROUND} M${x} ${top} V${top - 10}` +
  Array.from({ length: balconies }, (_, i) => ` M${x - 9} ${top + 52 + i * 42} H${x + 9} M${x - 7} ${top + 56 + i * 42} H${x + 7}`).join("");
const arcade = (x: number, count: number) =>
  `M${x} ${GROUND} V238 H${x + count * 26} V${GROUND}` + Array.from({ length: count }, (_, i) => ` M${x + 3 + i * 26} 238 a10 10 0 0 1 20 0`).join("");
const cypress = (x: number, top: number) => `M${x} ${GROUND} C${x - 13} ${GROUND - 46} ${x - 8} ${top + 26} ${x} ${top} C${x + 8} ${top + 26} ${x + 13} ${GROUND - 46} ${x} ${GROUND}`;
const windows = Array.from({ length: 7 }, (_, i) => `M${371 + i * 40} 252 v-16 a9 9 0 0 1 18 0 v16`).join(" ");

const STROKES: readonly Stroke[] = [
  { d: `M0 ${GROUND} H1000`, from: 0, to: 0.35 },
  { d: `${cypress(64, 176)} ${cypress(96, 196)} ${cypress(908, 186)} ${cypress(940, 168)}`, from: 0.05, to: 0.4, faint: true },
  { d: `M342 ${GROUND} V196 H658 V${GROUND} M342 222 H658 ${windows}`, from: 0.12, to: 0.5 },
  { d: "M342 196 a24 24 0 0 1 48 0 M610 196 a24 24 0 0 1 48 0 M390 196 Q394 156 436 152 M610 196 Q606 156 564 152", from: 0.22, to: 0.6 },
  { d: "M428 152 H572 M436 152 A64 60 0 0 1 564 152 M450 152 V140 M550 152 V140 M500 92 V72 M494 68 a7 7 0 1 0 9 -6", from: 0.3, to: 0.72 },
  { d: `${arcade(184, 5)} ${arcade(686, 5)}`, from: 0.36, to: 0.7, faint: true },
  { d: `${minaret(326, 34, 3)} ${minaret(674, 34, 3)}`, from: 0.42, to: 0.82 },
  { d: `${minaret(258, 62, 3)} ${minaret(742, 62, 3)}`, from: 0.48, to: 0.88 },
  { d: `${minaret(168, 112, 2)} ${minaret(832, 112, 2)}`, from: 0.54, to: 0.92 },
  { d: "M872 44 a26 26 0 1 0 22 42 a20 20 0 1 1 -22 -42 M120 58 v8 M116 62 h8 M420 30 v6 M417 33 h6 M610 46 v8 M606 50 h8 M780 110 v6 M777 113 h6", from: 0.6, to: 1 },
];

function DrawnStroke({ stroke, progress }: { stroke: Stroke; progress: MotionValue<number> }) {
  const pathLength = useTransform(progress, [stroke.from, stroke.to], [0, 1], { clamp: true });
  const opacity = useTransform(progress, [stroke.from, stroke.from + 0.04], [0, stroke.faint ? 0.5 : 1]);
  return <motion.path d={stroke.d} style={{ pathLength, opacity }} />;
}

/** Sultanahmet in one gold line: the great dome, its six minarets, cypress trees and a crescent; gulls cross as guests scroll. */
export default function SultanahmetSkyline({ progress }: SultanahmetSkylineProps) {
  const gullX = useTransform(progress, [0, 1], [120, 720]);
  const gullY = useTransform(progress, [0, 1], [150, 70]);
  const gullOpacity = useTransform(progress, [0.3, 0.45, 0.9, 1], [0, 1, 1, 0.6]);

  return (
    <svg viewBox="0 0 1000 300" className="vc-lineart sk-skyline" aria-hidden="true">
      {STROKES.map((stroke) => (
        <DrawnStroke key={stroke.d.slice(0, 28)} stroke={stroke} progress={progress} />
      ))}
      <motion.g style={{ x: gullX, y: gullY, opacity: gullOpacity }}>
        <path className="sk-gulls" d="M0 0 q7 -8 14 0 q7 -8 14 0 M40 -20 q5 -6 10 0 q5 -6 10 0 M-30 -12 q4 -5 8 0 q4 -5 8 0" />
      </motion.g>
    </svg>
  );
}
