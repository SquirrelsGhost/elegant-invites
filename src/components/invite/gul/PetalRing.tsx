// Needs a scroll-driven motion value to open the flower around the date petal by petal
"use client";

import type { CSSProperties } from "react";
import { motion, type MotionValue } from "framer-motion";
import { petalPath } from "@/components/invite/gul/rosePetals";

interface PetalRingProps {
  progress: MotionValue<number>;
}

const COUNT = 12;
const OUTER = petalPath(146, 44);
const INNER = petalPath(118, 40);
const TURNS = Array.from({ length: COUNT }, (_, i) => i * (360 / COUNT));

/** A large open bloom whose petals unfold one after another as guests scroll; the date sits in its heart. */
export default function PetalRing({ progress }: PetalRingProps) {
  return (
    <motion.svg viewBox="-150 -150 300 300" className="gb-ring" aria-hidden="true" style={{ "--b": progress } as unknown as CSSProperties}>
      <defs>
        <radialGradient id="gb-ring-outer" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="146">
          <stop offset="0.4" stopColor="#e79aa4" />
          <stop offset="0.9" stopColor="#f6cfcf" />
          <stop offset="1" stopColor="#fbe4e1" />
        </radialGradient>
        <radialGradient id="gb-ring-inner" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="118">
          <stop offset="0.45" stopColor="#c9647c" />
          <stop offset="0.95" stopColor="#eaa0aa" />
        </radialGradient>
      </defs>
      {TURNS.map((turn, i) => (
        <g key={`o${turn}`} transform={`rotate(${turn + 15})`}>
          <path className="gb-ring-petal" d={OUTER} fill="url(#gb-ring-outer)" style={{ "--i": i } as CSSProperties} />
        </g>
      ))}
      {TURNS.map((turn, i) => (
        <g key={`i${turn}`} transform={`rotate(${turn})`}>
          <path className="gb-ring-petal" d={INNER} fill="url(#gb-ring-inner)" style={{ "--i": i + 0.5 } as CSSProperties} />
        </g>
      ))}
      <circle r="70" className="gb-ring-heart" />
      <circle r="64" className="gb-ring-thread" />
    </motion.svg>
  );
}
