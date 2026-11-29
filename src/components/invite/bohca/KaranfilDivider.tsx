// Needs Framer Motion to stitch the divider as it scrolls into view
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INVITE_EASE } from "@/lib/inviteTheme";

const KARANFIL =
  "M0 6C-5 -2 -15 -6 -16 -18L-11 -14L-10 -23L-5 -16L-3 -26L0 -17L3 -26L5 -16L10 -23L11 -14L16 -18C15 -6 5 -2 0 6Z M-4 8C-4 2 4 2 4 8C4 13 -4 13 -4 8Z M0 13V26 M0 24C-6 24 -11 20 -13 14C-8 15 -3 18 0 24 M0 24C6 24 11 20 13 14C8 15 3 18 0 24";

/** A carnation between two rows of gold stitches. */
export default function KaranfilDivider() {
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
    <div className="zb-divider" aria-hidden="true">
      {line(false)}
      <motion.svg
        viewBox="-18 -28 36 56"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: reduced ? 0.01 : 1.2, ease: INVITE_EASE }}
      >
        <path d={KARANFIL} />
      </motion.svg>
      {line(true)}
    </div>
  );
}
