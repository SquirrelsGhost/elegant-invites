// Needs a scroll-driven motion value to light this candle at its turn
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface KinaCandleProps {
  progress: MotionValue<number>;
  /** Scroll share (0..1) at which the wick catches. */
  at: number;
  x: number;
  y: number;
  index: number;
}

/** One taper on the rim of the tray: wax body, wick, and a flame that catches as guests scroll. */
export default function KinaCandle({ progress, at, x, y, index }: KinaCandleProps) {
  const lit = useTransform(progress, [at, at + 0.05], [0, 1], { clamp: true });
  const halo = useTransform(lit, [0, 1], [0, 0.85]);

  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      <motion.circle cy="-21" r="26" fill="url(#sk-flame-halo)" style={{ opacity: halo }} />
      <rect x="-4.2" y="-8" width="8.4" height="19" rx="2.2" fill="url(#sk-wax)" />
      <ellipse cy="-8" rx="4.2" ry="1.6" fill="#fff6e4" />
      <path d="M0 -8 V-12" stroke="#3a1a12" strokeWidth="1" strokeLinecap="round" />
      <motion.g style={{ opacity: lit, scale: lit, originX: "0px", originY: "-11px" }}>
        <g className="sk-flame" style={{ animationDelay: `${-index * 0.37}s` }}>
          <path d="M0 -34 C5 -26 7.5 -21 7.5 -17 A7.5 7.5 0 0 1 -7.5 -17 C-7.5 -21 -5 -26 0 -34Z" fill="url(#sk-flame)" />
          <path d="M0 -24 C2.4 -20 3.4 -18 3.4 -16 A3.4 3.4 0 0 1 -3.4 -16 C-3.4 -18 -2.4 -20 0 -24Z" fill="#fffdf2" />
        </g>
      </motion.g>
    </g>
  );
}
