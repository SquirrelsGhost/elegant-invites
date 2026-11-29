// Needs a scroll-driven motion value to grow a single wreath leaf
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface WreathLeafProps {
  progress: MotionValue<number>;
  at: number;
  d: string;
  fill: string;
  transform: string;
}

export default function WreathLeaf({ progress, at, d, fill, transform }: WreathLeafProps) {
  const scale = useTransform(progress, [at, at + 0.14], [0, 1], { clamp: true });
  return (
    <g transform={transform}>
      <motion.path d={d} fill={fill} style={{ scale, originX: 0, originY: 0.5 }} />
    </g>
  );
}
