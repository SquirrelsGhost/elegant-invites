// Needs a scroll-driven motion value to draw and turn the star medallion around the date
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface KhatamMedallionProps {
  progress: MotionValue<number>;
}

const TICKS = Array.from({ length: 32 }, (_, i) => (i / 32) * 360);
const TIPS = Array.from({ length: 8 }, (_, i) => i * 45);
const SIXTEEN = Array.from({ length: 32 }, (_, i) => {
  const radius = i % 2 === 0 ? 176 : 156;
  const angle = (i / 32) * Math.PI * 2;
  return `${(Math.cos(angle) * radius).toFixed(1)},${(Math.sin(angle) * radius).toFixed(1)}`;
}).join(" ");

/** Rings of geometry around the wedding date: a sixteen-point rosette and the eight-point star turn against each other as the guest scrolls. */
export default function KhatamMedallion({ progress }: KhatamMedallionProps) {
  const ring = useTransform(progress, [0, 0.55], [0, 1], { clamp: true });
  const rosette = useTransform(progress, [0.15, 0.75], [0, 1], { clamp: true });
  const khatam = useTransform(progress, [0.3, 0.95], [0, 1], { clamp: true });
  const turn = useTransform(progress, [0, 1], [-30, 0]);
  const counter = useTransform(progress, [0, 1], [45, 0]);
  const beads = useTransform(progress, [0.7, 1], [0, 1], { clamp: true });

  return (
    <svg viewBox="-200 -200 400 400" className="as-medallion" aria-hidden="true">
      <motion.circle className="as-medallion-line" r="190" style={{ pathLength: ring, rotate: -90 }} />
      <motion.g className="as-medallion-ticks" style={{ opacity: ring, rotate: turn }}>
        {TICKS.map((angle) => (
          <line key={angle} x1="0" y1="-183" x2="0" y2="-178" transform={`rotate(${angle})`} />
        ))}
      </motion.g>
      <motion.g style={{ rotate: turn }}>
        <motion.polygon className="as-medallion-line as-medallion-faint" points={SIXTEEN} style={{ pathLength: rosette }} />
      </motion.g>
      <motion.g style={{ rotate: counter }}>
        <motion.rect className="as-medallion-line" x="-104" y="-104" width="208" height="208" style={{ pathLength: khatam }} />
        <g transform="rotate(45)">
          <motion.rect className="as-medallion-line" x="-104" y="-104" width="208" height="208" style={{ pathLength: khatam }} />
        </g>
        {TIPS.map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <motion.circle className="as-medallion-bead" cx="0" cy="-147" r="4" style={{ opacity: beads }} />
          </g>
        ))}
      </motion.g>
      <motion.circle className="as-medallion-line as-medallion-faint" r="97" style={{ pathLength: khatam, rotate: 90 }} />
    </svg>
  );
}
