// Needs in-view detection so the star turns into place when the divider scrolls into view
"use client";

import { motion, useReducedMotion } from "framer-motion";
import KhatamStar from "@/components/invite/alhambra/KhatamStar";
import { INVITE_EASE } from "@/lib/inviteTheme";

/** A gold thread with an eight-point star between two turquoise beads, used between the chapters. */
export default function StarDivider() {
  const reduced = useReducedMotion();
  const view = { once: true, margin: "0px 0px -12% 0px" };

  return (
    <div className="as-divider" aria-hidden="true">
      <motion.i initial={reduced ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={view} transition={{ duration: 1.6, ease: INVITE_EASE }} />
      <span className="as-divider-bead" />
      <motion.span
        className="as-divider-star"
        initial={reduced ? false : { opacity: 0, scale: 0.2, rotate: -135 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={view}
        transition={{ duration: 1.4, ease: INVITE_EASE, delay: 0.3 }}
      >
        <KhatamStar detailed />
      </motion.span>
      <span className="as-divider-bead" />
      <motion.i initial={reduced ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={view} transition={{ duration: 1.6, ease: INVITE_EASE }} />
    </div>
  );
}
