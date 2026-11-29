// Needs a scroll-driven motion value to draw the skyline and sail the ferry
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface IstanbulSkylineProps {
  progress: MotionValue<number>;
}

interface Stroke {
  d: string;
  from: number;
  to: number;
  faint?: boolean;
}

const minaret = (x: number, top: number) =>
  `M${x - 5} 240 V${top + 26} L${x} ${top} L${x + 5} ${top + 26} V240 M${x - 9} ${top + 52} H${x + 9} M${x - 9} ${top + 82} H${x + 9}`;

const STROKES: readonly Stroke[] = [
  { d: "M0 240 H1000", from: 0, to: 0.35 },
  { d: "M96 240 V152 H140 V240 M90 152 H146 M100 152 L118 106 L136 152 M118 106 V90", from: 0.1, to: 0.45 },
  { d: "M150 240 V208 H184 V218 H212 V196 H246 V212 H276 V240 M690 240 V214 H716 V202 H742 V240", from: 0.15, to: 0.5, faint: true },
  { d: "M380 240 V172 H580 V240 M400 172 A80 80 0 0 1 560 172 M480 92 V70 M474 66 a7 7 0 1 0 8 -6", from: 0.25, to: 0.7 },
  { d: "M330 240 V212 Q332 176 380 172 M630 240 V212 Q628 176 580 172 M420 172 a20 20 0 0 1 40 0 M500 172 a20 20 0 0 1 40 0", from: 0.35, to: 0.75 },
  { d: `${minaret(306, 52)} ${minaret(654, 52)} ${minaret(356, 96)} ${minaret(604, 96)}`, from: 0.4, to: 0.85 },
  { d: "M760 200 H1000 M800 240 V118 M940 240 V118 M760 200 Q784 190 800 120 Q870 216 940 120 Q966 180 1000 188 M835 200 V172 M870 200 V182 M905 200 V172", from: 0.5, to: 0.95 },
  { d: "M40 268 q20 -8 40 0 t40 0 t40 0 M300 282 q20 -8 40 0 t40 0 t40 0 t40 0 M610 266 q20 -8 40 0 t40 0 t40 0 M820 284 q20 -8 40 0 t40 0", from: 0.6, to: 1, faint: true },
];

function DrawnStroke({ stroke, progress }: { stroke: Stroke; progress: MotionValue<number> }) {
  const pathLength = useTransform(progress, [stroke.from, stroke.to], [0, 1], { clamp: true });
  const opacity = useTransform(progress, [stroke.from, stroke.from + 0.04], [0, stroke.faint ? 0.5 : 1]);
  return <motion.path d={stroke.d} style={{ pathLength, opacity }} />;
}

/** Old-city silhouette, Galata tower and the bridge in one gold line; a ferry crosses as guests scroll. */
export default function IstanbulSkyline({ progress }: IstanbulSkylineProps) {
  const ferryX = useTransform(progress, [0, 1], [40, 880]);
  const ferryOpacity = useTransform(progress, [0.3, 0.45], [0, 1]);

  return (
    <svg viewBox="0 0 1000 300" className="vc-lineart bi-skyline" aria-hidden="true">
      {STROKES.map((stroke) => (
        <DrawnStroke key={stroke.d.slice(0, 24)} stroke={stroke} progress={progress} />
      ))}
      <motion.g style={{ x: ferryX, opacity: ferryOpacity }}>
        <path className="bi-ferry" d="M0 252 h58 l-7 11 h-44 z M11 252 v-9 h30 v9 M22 243 v-8 h6 v8 M41 247 h8" />
      </motion.g>
    </svg>
  );
}
