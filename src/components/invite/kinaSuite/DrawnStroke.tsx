// Needs a scroll-driven motion value to draw one stroke of a line drawing
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

export interface LineStroke {
  d: string;
  from: number;
  to: number;
  faint?: boolean;
  className?: string;
}

interface DrawnStrokeProps {
  stroke: LineStroke;
  progress: MotionValue<number>;
}

/** One pen stroke that draws itself between `from` and `to` of the given progress. */
export default function DrawnStroke({ stroke, progress }: DrawnStrokeProps) {
  const pathLength = useTransform(progress, [stroke.from, stroke.to], [0, 1], { clamp: true });
  const opacity = useTransform(progress, [stroke.from, stroke.from + 0.04], [0, stroke.faint ? 0.5 : 1]);
  return <motion.path d={stroke.d} className={stroke.className} style={{ pathLength, opacity }} />;
}
