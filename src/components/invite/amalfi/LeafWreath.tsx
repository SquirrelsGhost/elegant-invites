// Needs a scroll-driven motion value to grow the wreath from its base up to the crown
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { LEAF_GREENS, LEMON_PATH, leafPath } from "@/components/invite/amalfi/botanicalShapes";
import WreathLeaf from "@/components/invite/amalfi/WreathLeaf";

interface LeafWreathProps {
  progress: MotionValue<number>;
}

const RADIUS = 150;
const COUNT = 40;
const LEAVES = Array.from({ length: COUNT }, (_, i) => {
  const angle = (i / COUNT) * 360;
  // 90deg points down in SVG; leaves nearest the base sprout first on both sides
  const fromBase = Math.abs(((angle - 90 + 540) % 360) - 180) / 180;
  return { angle, at: fromBase * 0.72, tilt: i % 2 === 0 ? 58 : 122, length: i % 3 === 0 ? 52 : 44 };
});
const LEMONS = [
  { angle: 62, at: 0.5 },
  { angle: 118, at: 0.56 },
  { angle: 268, at: 0.84 },
] as const;

function WreathLemon({ progress, angle, at }: { progress: MotionValue<number>; angle: number; at: number }) {
  const scale = useTransform(progress, [at, at + 0.14], [0, 1], { clamp: true });
  return (
    <g transform={`rotate(${angle}) translate(${RADIUS} 0) rotate(${-angle}) translate(0 -20)`}>
      <motion.g style={{ scale, originX: 0.5, originY: 0 }}>
        <path d={LEMON_PATH} fill="#EDC63D" stroke="#B98D1E" strokeWidth="1.2" />
        <path d="M-10 16 C-12 27 -9 38 -3 44" fill="none" stroke="#FFF8C8" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      </motion.g>
    </g>
  );
}

/** A wreath of lemon leaves that grows around the date as guests scroll. */
export default function LeafWreath({ progress }: LeafWreathProps) {
  const ring = useTransform(progress, [0, 0.7], [0, 1], { clamp: true });

  return (
    <svg viewBox="-215 -215 430 430" className="ab-wreath" aria-hidden="true">
      <motion.circle r={RADIUS} fill="none" stroke="#6B5A3A" strokeWidth="1.6" transform="rotate(90)" style={{ pathLength: ring }} />
      {LEAVES.map((leaf, i) => (
        <WreathLeaf
          key={leaf.angle}
          progress={progress}
          at={leaf.at}
          d={leafPath(leaf.length)}
          fill={LEAF_GREENS[i % LEAF_GREENS.length]}
          transform={`rotate(${leaf.angle}) translate(${RADIUS} 0) rotate(${leaf.tilt})`}
        />
      ))}
      {LEMONS.map((lemon) => (
        <WreathLemon key={lemon.angle} progress={progress} angle={lemon.angle} at={lemon.at} />
      ))}
    </svg>
  );
}
