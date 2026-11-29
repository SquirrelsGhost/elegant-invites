// Needs Framer Motion scroll hooks to animate the top brushed-gold reading indicator
"use client";

import { motion, useScroll, useSpring } from "framer-motion";

interface AtelierScrollProgressProps {
  className?: string;
}

export default function AtelierScrollProgress({ className = "" }: AtelierScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent-soft)] to-[var(--accent)] ${className}`}
      style={{ scaleX }}
    />
  );
}
