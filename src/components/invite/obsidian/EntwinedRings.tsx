// Needs a scroll-driven motion value to slide the two rings together until they interlock
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface EntwinedRingsProps {
  progress: MotionValue<number>;
}

/** Two gold bands drift in from either side and link; a spark marks the moment they meet. */
export default function EntwinedRings({ progress }: EntwinedRingsProps) {
  const leftX = useTransform(progress, [0, 0.85], [-104, 0], { clamp: true });
  const rightX = useTransform(progress, [0, 0.85], [104, 0], { clamp: true });
  const linked = useTransform(progress, [0.8, 0.9], [0, 1], { clamp: true });
  const spark = useTransform(progress, [0.84, 0.94, 1], [0, 1.25, 1], { clamp: true });

  return (
    <svg viewBox="0 0 400 260" className="og-rings" aria-hidden="true">
      <defs>
        <linearGradient id="og-ring-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8f6b33" />
          <stop offset="0.35" stopColor="#f6e6bd" />
          <stop offset="0.6" stopColor="#c9a465" />
          <stop offset="1" stopColor="#8f6b33" />
        </linearGradient>
        <linearGradient id="og-ring-b" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9a7438" />
          <stop offset="0.4" stopColor="#fff7e1" />
          <stop offset="0.7" stopColor="#d2ac68" />
          <stop offset="1" stopColor="#8f6b33" />
        </linearGradient>
      </defs>
      <motion.g style={{ x: leftX }}>
        <circle cx="152" cy="130" r="100" fill="none" stroke="url(#og-ring-a)" strokeWidth="6" />
      </motion.g>
      <motion.g style={{ x: rightX }}>
        <circle cx="248" cy="130" r="100" fill="none" stroke="url(#og-ring-b)" strokeWidth="6" />
      </motion.g>
      <motion.path d="M222.7 200.7 A100 100 0 0 1 172.8 227.8" fill="none" stroke="url(#og-ring-a)" strokeWidth="6" style={{ opacity: linked }} />
      <motion.g style={{ scale: spark, opacity: linked, originX: "200px", originY: "42px" }}>
        <path d="M200 14 L204.5 37.5 L228 42 L204.5 46.5 L200 70 L195.5 46.5 L172 42 L195.5 37.5Z" fill="#fff7e1" />
        <circle cx="200" cy="42" r="20" fill="rgba(246,230,189,0.25)" />
      </motion.g>
    </svg>
  );
}
