// Needs Framer Motion to open the small rose as it scrolls into view
"use client";

import { motion, useReducedMotion } from "framer-motion";
import RoseGlyph, { RoseDefs } from "@/components/invite/gul/RoseGlyph";
import { INVITE_EASE } from "@/lib/inviteTheme";

/** A single rose between two leafy hairlines. */
export default function RoseDivider() {
  const reduced = useReducedMotion();
  const line = (flip: boolean) => (
    <motion.i
      style={{ originX: flip ? 0 : 1 }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: reduced ? 0.01 : 1.6, ease: INVITE_EASE, delay: reduced ? 0 : 0.3 }}
    />
  );

  return (
    <div className="gb-divider" aria-hidden="true">
      {line(false)}
      <motion.svg
        viewBox="-40 -40 80 80"
        initial={{ opacity: 0, scale: 0.3, rotate: -120 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: reduced ? 0.01 : 1.6, ease: INVITE_EASE }}
      >
        <RoseDefs />
        <path className="gb-divider-leaf" d="M-18 0C-28 -9 -38 -6 -40 2C-32 9 -24 8 -18 0ZM18 0C28 -9 38 -6 40 2C32 9 24 8 18 0Z" />
        <RoseGlyph size={24} fromLayer={1} />
      </motion.svg>
      {line(true)}
    </div>
  );
}
