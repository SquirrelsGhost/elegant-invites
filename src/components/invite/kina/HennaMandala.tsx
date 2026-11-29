// Needs Framer Motion to let the medallion bloom ring by ring
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HENNA_MANDALA } from "@/components/invite/kina/hennaMandalaPaths";

interface HennaMandalaProps {
  className?: string;
  /** Draws the rings from the heart outwards once true. Omit for a finished medallion. */
  play?: boolean;
  delay?: number;
}

/** A henna medallion in the manner of an Ottoman şemse: petals, scallops and dotted rings in fine gold line. */
export default function HennaMandala({ className, play = true, delay = 0 }: HennaMandalaProps) {
  const reduced = useReducedMotion();

  return (
    <svg viewBox="-200 -200 400 400" className={className} aria-hidden="true">
      {HENNA_MANDALA.map((layer, i) =>
        layer.dotted ? (
          <motion.path
            key={i}
            d={layer.d}
            className="sk-mandala-dots"
            strokeDasharray={`0.1 ${layer.dotted}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: play ? 0.9 : 0 }}
            transition={{ duration: 1.2, delay: reduced ? 0 : delay + i * 0.22 + 0.5 }}
          />
        ) : (
          <motion.path
            key={i}
            d={layer.d}
            className={layer.faint ? "sk-mandala-faint" : undefined}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={play ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 2.4, ease: [0.4, 0, 0.2, 1], delay: reduced ? 0 : delay + i * 0.22 }}
          />
        ),
      )}
    </svg>
  );
}
