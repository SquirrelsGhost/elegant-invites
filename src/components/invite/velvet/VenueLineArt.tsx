// Needs a scroll-driven motion value to draw the villa line by line
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface VenueLineArtProps {
  progress: MotionValue<number>;
}

interface Stroke {
  d: string;
  from: number;
  to: number;
  faint?: boolean;
}

const arch = (x: number) => `M${x} 300 V256 A17 17 0 0 1 ${x + 34} 256 V300`;
const cypress = (x: number, top: number) => `M${x} 300 C${x - 13} 262 ${x - 9} ${top + 34} ${x} ${top} C${x + 9} ${top + 34} ${x + 13} 262 ${x} 300`;

const STROKES: readonly Stroke[] = [
  { d: "M0 262 C70 222 110 176 160 196 C210 216 236 132 300 112 C352 96 384 182 440 168 C500 152 520 96 590 120 C660 144 700 214 800 196", from: 0, to: 0.4, faint: true },
  { d: "M0 300 H800", from: 0.1, to: 0.45 },
  { d: "M250 300 V226 H550 V300", from: 0.2, to: 0.55 },
  { d: "M238 226 H562 M250 214 H550 M250 214 V226 M550 214 V226", from: 0.3, to: 0.6 },
  { d: "M352 214 L400 178 L448 214", from: 0.4, to: 0.65 },
  { d: [270, 326, 383, 440, 496].map(arch).join(" "), from: 0.4, to: 0.8 },
  { d: `${cypress(206, 150)} ${cypress(176, 190)} ${cypress(594, 142)} ${cypress(626, 186)}`, from: 0.45, to: 0.85 },
  { d: "M664 86 a26 26 0 1 0 0.1 0", from: 0.55, to: 0.9, faint: true },
  { d: "M60 328 q20 -8 40 0 t40 0 t40 0 M300 344 q20 -8 40 0 t40 0 t40 0 t40 0 M560 326 q20 -8 40 0 t40 0 t40 0 M180 368 q20 -8 40 0 t40 0 M470 372 q20 -8 40 0 t40 0 t40 0", from: 0.6, to: 1, faint: true },
];

function DrawnStroke({ stroke, progress }: { stroke: Stroke; progress: MotionValue<number> }) {
  const pathLength = useTransform(progress, [stroke.from, stroke.to], [0, 1], { clamp: true });
  const opacity = useTransform(progress, [stroke.from, stroke.from + 0.04], [0, stroke.faint ? 0.5 : 1]);
  return <motion.path d={stroke.d} style={{ pathLength, opacity }} />;
}

/** Villa, cypresses, lake and mountains in a single gold line, drawn as the guest scrolls. */
export default function VenueLineArt({ progress }: VenueLineArtProps) {
  return (
    <svg viewBox="0 0 800 400" className="vc-lineart" aria-hidden="true">
      {STROKES.map((stroke) => (
        <DrawnStroke key={stroke.d.slice(0, 24)} stroke={stroke} progress={progress} />
      ))}
    </svg>
  );
}
