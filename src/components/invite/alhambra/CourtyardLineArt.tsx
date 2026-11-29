// Needs a scroll-driven motion value to draw the palace court line by line
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface CourtyardLineArtProps {
  progress: MotionValue<number>;
}

interface Stroke {
  d: string;
  from: number;
  to: number;
  faint?: boolean;
  /** Mirrored in the pool. */
  mirrored?: boolean;
}

const BAYS = [160, 256, 352, 448, 544] as const;
const bay = (x: number) => `M${x + 8} 300V238L${x + 5} 232A47.5 47.5 0 1 1 ${x + 91} 232L${x + 88} 238V300`;
const cypress = (x: number, top: number) => `M${x} 300C${x - 14} 262 ${x - 9} ${top + 36} ${x} ${top}C${x + 9} ${top + 36} ${x + 14} 262 ${x} 300`;

const STROKES: readonly Stroke[] = [
  { d: "M0 300H800", from: 0, to: 0.35 },
  { d: BAYS.map(bay).join(" "), from: 0.1, to: 0.6, mirrored: true },
  { d: "M150 150H650M150 138H650M140 138L160 118H640L660 138", from: 0.25, to: 0.65, mirrored: true },
  { d: "M340 118V72H460V118M328 72L400 34L472 72ZM380 106V90a8 8 0 0 1 16 0V106M404 106V90a8 8 0 0 1 16 0V106", from: 0.35, to: 0.75, mirrored: true },
  { d: "M0 196H140V300M660 300V196H800", from: 0.3, to: 0.7, faint: true },
  { d: `${cypress(84, 120)} ${cypress(46, 168)} ${cypress(716, 112)} ${cypress(754, 164)}`, from: 0.4, to: 0.85, mirrored: true },
  { d: "M676 52A27 27 0 1 0 700 80A21 21 0 1 1 676 52Z", from: 0.55, to: 0.9, faint: true },
  { d: "M368 300q32 20 64 0M400 310V300M388 284h24", from: 0.6, to: 0.9 },
];

const RIPPLES = "M70 334q18-7 36 0t36 0M250 350q18-7 36 0t36 0t36 0M520 338q18-7 36 0t36 0M610 366q18-7 36 0t36 0M150 376q18-7 36 0t36 0";

function DrawnStroke({ stroke, progress }: { stroke: Stroke; progress: MotionValue<number> }) {
  const pathLength = useTransform(progress, [stroke.from, stroke.to], [0, 1], { clamp: true });
  const opacity = useTransform(progress, [stroke.from, stroke.from + 0.04], [0, stroke.faint ? 0.5 : 1]);
  return <motion.path className="as-court-line" d={stroke.d} style={{ pathLength, opacity }} />;
}

/** The court of a Nasrid palace at night: arcade, tower and cypresses in one gold line, mirrored in the long pool, with a small fountain playing. */
export default function CourtyardLineArt({ progress }: CourtyardLineArtProps) {
  const water = useTransform(progress, [0.7, 1], [0, 1], { clamp: true });

  return (
    <svg viewBox="0 0 800 450" className="vc-lineart as-court" aria-hidden="true">
      <defs>
        <linearGradient id="as-court-fade-ramp" x1="0" y1="300" x2="0" y2="450" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0.42" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="as-court-fade" maskUnits="userSpaceOnUse" x="0" y="300" width="800" height="150">
          <rect x="0" y="300" width="800" height="150" fill="url(#as-court-fade-ramp)" />
        </mask>
      </defs>
      <g className="as-court-mirror" mask="url(#as-court-fade)">
        <g transform="translate(0 600) scale(1 -1)">
          {STROKES.filter((stroke) => stroke.mirrored).map((stroke) => (
            <DrawnStroke key={stroke.d.slice(0, 24)} stroke={stroke} progress={progress} />
          ))}
        </g>
      </g>
      {STROKES.map((stroke) => (
        <DrawnStroke key={stroke.d.slice(0, 24)} stroke={stroke} progress={progress} />
      ))}
      <motion.path className="as-court-ripples" d={RIPPLES} style={{ opacity: water }} />
      <motion.g style={{ opacity: water }}>
        <path className="as-court-jet" d="M400 284q-18-42-34 12" />
        <path className="as-court-jet" d="M400 284q18-42 34 12" />
        <path className="as-court-jet as-court-jet-mid" d="M400 284v-34" />
      </motion.g>
    </svg>
  );
}
