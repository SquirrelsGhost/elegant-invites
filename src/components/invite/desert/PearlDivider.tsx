// Needs in-view detection so the pearls roll into place when the divider scrolls into view
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INVITE_EASE } from "@/lib/inviteTheme";

const SIZES = ["sm", "lg", "sm"] as const;

/** Three pearls on a fine gold thread, used between the chapters. */
export default function PearlDivider() {
  const reduced = useReducedMotion();

  return (
    <div className="dp-divider" aria-hidden="true">
      <motion.i
        initial={reduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 1.6, ease: INVITE_EASE }}
      />
      {SIZES.map((size, i) => (
        <motion.span
          key={i}
          className="dp-divider-pearl"
          data-size={size}
          initial={reduced ? false : { opacity: 0, scale: 0.2 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.9, ease: INVITE_EASE, delay: 0.5 + Math.abs(i - 1) * 0.18 }}
        >
          <span className="dp-pearl dp-pearl-sm" />
        </motion.span>
      ))}
      <motion.i
        initial={reduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 1.6, ease: INVITE_EASE }}
      />
    </div>
  );
}
