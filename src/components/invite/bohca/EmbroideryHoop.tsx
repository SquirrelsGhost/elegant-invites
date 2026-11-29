// Needs a scroll-driven motion value to sew the ring of stitches around the date
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface EmbroideryHoopProps {
  progress: MotionValue<number>;
}

const RADIUS = 80;
const BLOSSOMS = [0.12, 0.3, 0.5, 0.7, 0.88] as const;
const BLOSSOM = "M0 0C-5 -5 -5 -12 0 -15C5 -12 5 -5 0 0Z";
const PETALS = [0, 72, 144, 216, 288] as const;

function HoopBlossom({ at, progress }: { at: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [at, at + 0.06], [0, 1]);
  const angle = at * Math.PI * 2;
  return (
    <motion.g style={{ opacity }}>
      <g transform={`translate(${(Math.sin(angle) * RADIUS).toFixed(1)} ${(-Math.cos(angle) * RADIUS).toFixed(1)})`}>
        {PETALS.map((turn) => (
          <path key={turn} d={BLOSSOM} transform={`rotate(${turn}) scale(0.62)`} />
        ))}
        <circle r="1.8" className="zb-hoop-eye" />
      </g>
    </motion.g>
  );
}

/** An embroidery hoop (kasnak): a needle sews a ring of gold stitches around the day as guests scroll. */
export default function EmbroideryHoop({ progress }: EmbroideryHoopProps) {
  const needleX = useTransform(progress, (p) => Math.sin(p * Math.PI * 2) * RADIUS);
  const needleY = useTransform(progress, (p) => -Math.cos(p * Math.PI * 2) * RADIUS);
  const needleOpacity = useTransform(progress, [0, 0.03, 0.96, 1], [0, 1, 1, 0]);

  return (
    <svg viewBox="-120 -132 240 252" className="zb-hoop" aria-hidden="true">
      <defs>
        <linearGradient id="zb-hoop-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e3bd7c" />
          <stop offset="0.5" stopColor="#b98a48" />
          <stop offset="1" stopColor="#7d5524" />
        </linearGradient>
        <radialGradient id="zb-hoop-cloth" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#11604d" />
          <stop offset="1" stopColor="#072a22" />
        </radialGradient>
        <mask id="zb-hoop-sewn" maskUnits="userSpaceOnUse" x="-120" y="-120" width="240" height="240">
          <motion.circle r={RADIUS} fill="none" stroke="#fff" strokeWidth="10" transform="rotate(-90)" style={{ pathLength: progress }} />
        </mask>
      </defs>

      <circle r="100" fill="url(#zb-hoop-cloth)" />
      <circle r="104" fill="none" stroke="url(#zb-hoop-wood)" strokeWidth="9" />
      <circle r="99" fill="none" stroke="#5d3d16" strokeWidth="0.8" opacity="0.7" />
      <circle r="109" fill="none" stroke="#f3dca6" strokeWidth="0.6" opacity="0.6" />
      <path d="M-9 -110V-124H9V-110M-13 -119H13" fill="none" stroke="url(#zb-hoop-wood)" strokeWidth="4" strokeLinecap="round" />

      <circle r={RADIUS} className="zb-hoop-guide" />
      <circle r={RADIUS} className="zb-hoop-stitches" mask="url(#zb-hoop-sewn)" />
      <g className="zb-hoop-blossoms">
        {BLOSSOMS.map((at) => (
          <HoopBlossom key={at} at={at} progress={progress} />
        ))}
      </g>
      <motion.g style={{ x: needleX, y: needleY, opacity: needleOpacity }}>
        <path className="zb-hoop-needle" d="M0 0L17 -27" />
        <path className="zb-hoop-thread" d="M15.2 -24.6C14 -27 16 -29.4 18 -28.4" />
      </motion.g>
    </svg>
  );
}
