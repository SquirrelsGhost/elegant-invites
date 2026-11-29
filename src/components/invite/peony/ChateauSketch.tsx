// Needs a scroll-driven motion value to ink the château and let the washes flow in
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { CHATEAU_STROKES, CHATEAU_WASHES, type InkStroke, type Wash } from "@/components/invite/peony/chateauStrokes";

interface ChateauSketchProps {
  progress: MotionValue<number>;
}

function InkLine({ stroke, progress }: { stroke: InkStroke; progress: MotionValue<number> }) {
  const pathLength = useTransform(progress, [stroke.from, stroke.to], [0, 1], { clamp: true });
  const opacity = useTransform(progress, [stroke.from, stroke.from + 0.04], [0, stroke.faint ? 0.55 : 0.9]);
  return <motion.path className="pa-chateau-ink" d={stroke.d} style={{ pathLength, opacity }} />;
}

function WashBlot({ wash, progress }: { wash: Wash; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [wash.at, wash.at + 0.2], [0, 0.78], { clamp: true });
  const scale = useTransform(progress, [wash.at, wash.at + 0.3], [0.8, 1], { clamp: true });
  return <motion.path className="pa-chateau-wash" d={wash.d} style={{ opacity, scale, fill: wash.fill }} />;
}

/** Venue illustration in ink and wash, the way wedding stationers paint it: drawn line by line, then coloured loosely. */
export default function ChateauSketch({ progress }: ChateauSketchProps) {
  return (
    <svg viewBox="0 0 800 410" className="vc-lineart pa-chateau" aria-hidden="true">
      <g filter="url(#pa-wet-edge)" transform="translate(3 2)">
        {CHATEAU_WASHES.map((wash) => (
          <WashBlot key={wash.d.slice(0, 24)} wash={wash} progress={progress} />
        ))}
      </g>
      {CHATEAU_STROKES.map((stroke) => (
        <InkLine key={stroke.d.slice(0, 24)} stroke={stroke} progress={progress} />
      ))}
    </svg>
  );
}
