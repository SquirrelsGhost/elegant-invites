// Needs Framer Motion to draw the illuminated band when it scrolls into view
"use client";

import { motion, useReducedMotion } from "framer-motion";

const SCROLL_LEFT = "M112 14 C96 2 78 6 74 16 C71 24 82 27 84 20 M74 16 C58 26 40 22 30 12 C24 6 14 8 6 14";
const SCROLL_RIGHT = "M128 14 C144 2 162 6 166 16 C169 24 158 27 156 20 M166 16 C182 26 200 22 210 12 C216 6 226 8 234 14";

/** Illumination between chapters: a lapis lozenge with two gold rumi scrolls. */
export default function FermanDivider() {
  const reduced = useReducedMotion();
  const draw = {
    initial: { pathLength: reduced ? 1 : 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 1.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number], delay: 0.25 },
  };

  return (
    <svg className="sf-divider" viewBox="0 0 240 28" aria-hidden="true">
      <motion.path d={SCROLL_LEFT} {...draw} />
      <motion.path d={SCROLL_RIGHT} {...draw} />
      <motion.g
        initial={{ scale: reduced ? 1 : 0, rotate: reduced ? 0 : -90 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 160, damping: 14 }}
        style={{ transformOrigin: "120px 14px" }}
      >
        <path className="sf-divider-gem" d="M120 3 L131 14 L120 25 L109 14 Z" />
        <circle className="sf-divider-dot" cx="120" cy="14" r="2.6" />
      </motion.g>
    </svg>
  );
}
