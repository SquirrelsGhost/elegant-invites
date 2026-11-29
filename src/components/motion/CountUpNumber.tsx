// Needs in-view detection and a Framer Motion tween to count a figure up once it is seen
"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

interface CountUpNumberProps {
  value: number;
  prefix?: string;
  duration?: number;
  delay?: number;
  className?: string;
}

export default function CountUpNumber({
  value,
  prefix = "",
  duration = 1.4,
  delay = 0,
  className,
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduced) return;
    const controls = animate(0, value, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        node.textContent = `${prefix}${Math.round(latest)}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value, prefix, duration, delay]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {prefix}
      {value}
    </span>
  );
}
