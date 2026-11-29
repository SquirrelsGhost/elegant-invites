// Needs in-view detection so the gold vein runs across the stone when it scrolls into view
"use client";

import { motion, useReducedMotion } from "framer-motion";

interface KintsugiVeinProps {
  /** Picks one of the hand-drawn vein shapes. */
  variant?: 0 | 1 | 2;
}

const VEINS = [
  "M0 34 L96 30 L150 42 L238 24 L310 38 L402 30 L470 46 L560 26 L640 36 L716 22 L800 40 L890 30 L1000 36 M238 24 L262 8 L300 4 M560 26 L590 50 L640 56 M800 40 L826 54",
  "M0 26 L84 38 L170 22 L250 34 L330 18 L424 40 L500 28 L596 44 L672 26 L760 36 L850 20 L930 34 L1000 28 M330 18 L352 4 M596 44 L620 58 L668 60 M170 22 L196 8 L236 6",
  "M0 40 L110 28 L190 42 L280 30 L356 44 L450 22 L530 36 L620 24 L700 42 L790 28 L880 38 L1000 24 M450 22 L470 6 L512 2 M700 42 L728 56 M280 30 L300 14",
] as const;

/** A kintsugi seam: the gold that mends the obsidian, used as a divider between scenes. */
export default function KintsugiVein({ variant = 0 }: KintsugiVeinProps) {
  const reduced = useReducedMotion();

  return (
    <svg viewBox="0 0 1000 64" preserveAspectRatio="none" className="og-vein" aria-hidden="true">
      <motion.path
        d={VEINS[variant]}
        initial={reduced ? false : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -18% 0px" }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
