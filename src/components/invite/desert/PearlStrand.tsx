// Needs a scroll-driven motion value to string the pearls one by one
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { STRAND_CENTRE, STRAND_PATH, STRAND_PEARLS, type StrandPearl } from "@/components/invite/desert/pearlStrandLayout";

interface PearlStrandProps {
  progress: MotionValue<number>;
}

function Pearl({ pearl, progress }: { pearl: StrandPearl; progress: MotionValue<number> }) {
  const start = 0.08 + pearl.rank * 0.58;
  const scale = useTransform(progress, [start, start + 0.14], [0, 1], { clamp: true });
  const opacity = useTransform(progress, [start, start + 0.06], [0, 1], { clamp: true });

  return (
    <motion.g style={{ scale, opacity }}>
      <circle cx={pearl.x} cy={pearl.y} r={pearl.r} fill="url(#dp-nacre)" />
      <circle cx={pearl.x} cy={pearl.y} r={pearl.r} fill="url(#dp-orient)" opacity="0.5" />
      <ellipse cx={pearl.x - pearl.r * 0.34} cy={pearl.y - pearl.r * 0.38} rx={pearl.r * 0.26} ry={pearl.r * 0.17} fill="#fff" opacity="0.92" />
    </motion.g>
  );
}

/** A necklace that strings itself from the clasp ends inwards; the drop pearl falls into place last. */
export default function PearlStrand({ progress }: PearlStrandProps) {
  const thread = useTransform(progress, [0, 0.55], [0, 1], { clamp: true });
  const dropY = useTransform(progress, [0.8, 1], [-26, 0], { clamp: true });
  const dropOpacity = useTransform(progress, [0.8, 0.9], [0, 1], { clamp: true });
  const { x, y } = STRAND_CENTRE;
  const top = y + 12.5;

  return (
    <svg viewBox="0 0 600 240" className="dp-strand" aria-hidden="true">
      <defs>
        <radialGradient id="dp-nacre" cx="0.36" cy="0.3" r="0.78">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.32" stopColor="#fbf3e5" />
          <stop offset="0.7" stopColor="#e8d8be" />
          <stop offset="1" stopColor="#a98f69" />
        </radialGradient>
        <linearGradient id="dp-orient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#cfe0f6" stopOpacity="0" />
          <stop offset="0.55" stopColor="#cfe0f6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd3c6" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="dp-thread" x1="14" y1="0" x2="586" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#dcbb7e" stopOpacity="0" />
          <stop offset="0.16" stopColor="#dcbb7e" />
          <stop offset="0.84" stopColor="#dcbb7e" />
          <stop offset="1" stopColor="#dcbb7e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path d={STRAND_PATH} className="dp-strand-thread" style={{ pathLength: thread }} />
      {STRAND_PEARLS.map((pearl) => (
        <Pearl key={`${pearl.x}-${pearl.y}`} pearl={pearl} progress={progress} />
      ))}
      <motion.g style={{ y: dropY, opacity: dropOpacity }}>
        <path d={`M${x - 3.4} ${top + 5} L${x} ${top - 1} L${x + 3.4} ${top + 5}Z`} fill="#d9b877" />
        <path
          d={`M${x} ${top + 4} C${x + 5} ${top + 12} ${x + 11} ${top + 20} ${x + 11} ${top + 28} A11 11 0 0 1 ${x - 11} ${top + 28} C${x - 11} ${top + 20} ${x - 5} ${top + 12} ${x} ${top + 4}Z`}
          fill="url(#dp-nacre)"
        />
        <ellipse cx={x - 4} cy={top + 22} rx="2.6" ry="4" fill="#fff" opacity="0.9" />
      </motion.g>
    </svg>
  );
}
