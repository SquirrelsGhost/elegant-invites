// Needs a scroll-driven motion value to draw the palace and light its arches
"use client";

import { motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import {
  CENTRE_STROKES,
  GATE_ARCH_PATH,
  WATER_STROKES,
  WING_ARCH_PATHS,
  WING_STROKES,
  type MirageStroke,
} from "@/components/invite/desert/mirageStrokes";

interface MirageLineArtProps {
  progress: MotionValue<number>;
}

function DrawnStroke({ stroke, progress }: { stroke: MirageStroke; progress: MotionValue<number> }) {
  const pathLength = useTransform(progress, [stroke.from, stroke.to], [0, 1], { clamp: true });
  const opacity = useTransform(progress, [stroke.from, stroke.from + 0.04], [0, stroke.faint ? 0.5 : 1]);
  return <motion.path className="dp-mirage-line" d={stroke.d} style={{ pathLength, opacity }} />;
}

/** A desert palace in one gold line: palms, wind towers, arcades and a domed gatehouse, mirrored in still water that shimmers like a mirage. */
export default function MirageLineArt({ progress }: MirageLineArtProps) {
  const reduced = useReducedMotion();
  const lamps = useTransform(progress, [0.78, 1], [0, 1], { clamp: true });

  return (
    <svg viewBox="0 0 1000 400" className="dp-mirage" aria-hidden="true">
      <defs>
        <linearGradient id="dp-mirage-fade" x1="0" y1="250" x2="0" y2="392" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="dp-mirage-mask" maskUnits="userSpaceOnUse" x="0" y="250" width="1000" height="150">
          <rect x="0" y="250" width="1000" height="150" fill="url(#dp-mirage-fade)" />
        </mask>
        <filter id="dp-mirage-shimmer" x="-4%" y="-10%" width="108%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency="0.003 0.085" numOctaves="1" seed="4" result="heat">
            {!reduced && <animate attributeName="baseFrequency" dur="11s" values="0.003 0.085;0.003 0.13;0.003 0.085" repeatCount="indefinite" />}
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="heat" scale="11" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      <g id="dp-mirage-palace">
        <g id="dp-mirage-wing">
          <motion.g style={{ opacity: lamps }}>
            {WING_ARCH_PATHS.map((d) => (
              <path key={d} className="dp-mirage-lamp" d={`${d}Z`} />
            ))}
          </motion.g>
          {WING_STROKES.map((stroke) => (
            <DrawnStroke key={stroke.d.slice(0, 28)} stroke={stroke} progress={progress} />
          ))}
        </g>
        <use href="#dp-mirage-wing" transform="translate(1000 0) scale(-1 1)" />
        <motion.path className="dp-mirage-lamp" d={`${GATE_ARCH_PATH}Z`} style={{ opacity: lamps }} />
        {CENTRE_STROKES.map((stroke) => (
          <DrawnStroke key={stroke.d.slice(0, 28)} stroke={stroke} progress={progress} />
        ))}
      </g>

      <g mask="url(#dp-mirage-mask)" filter="url(#dp-mirage-shimmer)" className="dp-mirage-reflection">
        <use href="#dp-mirage-palace" transform="translate(0 500) scale(1 -1)" />
      </g>
      {WATER_STROKES.map((stroke) => (
        <DrawnStroke key={stroke.d.slice(0, 28)} stroke={stroke} progress={progress} />
      ))}
    </svg>
  );
}
