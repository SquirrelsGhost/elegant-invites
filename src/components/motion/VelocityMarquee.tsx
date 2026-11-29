// Needs scroll velocity and a frame loop so the band speeds up and leans while the page scrolls
"use client";

import type { ReactNode } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

interface VelocityMarqueeProps {
  children: ReactNode;
  /** Percent of one track per second; negative runs left, positive runs right. */
  speed?: number;
  className?: string;
}

function wrapPercent(value: number): number {
  const range = 50;
  return ((((value + range) % range) + range) % range) - range;
}

export default function VelocityMarquee({ children, speed = -1.6, className = "" }: VelocityMarqueeProps) {
  const reduced = useReducedMotion();
  const baseX = useMotionValue(speed > 0 ? -50 : 0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 380 });
  const boost = useTransform(smoothVelocity, [-1800, 0, 1800], [5, 0, 5]);
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [7, 0, -7]);
  const x = useTransform(baseX, (v) => `${v}%`);

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    const step = speed * (1 + boost.get()) * (Math.min(delta, 64) / 1000);
    baseX.set(wrapPercent(baseX.get() + step));
  });

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div className="flex w-max will-change-transform" style={{ x, skewX: reduced ? 0 : skewX }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
