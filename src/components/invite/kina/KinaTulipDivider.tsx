// Needs Framer Motion to draw the divider as it scrolls into view
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface KinaTulipDividerProps {
  className?: string;
}

const TULIP =
  "M0 -15C-3 -9 -7 -4 -6 4C-5 10 -2 12 0 12C2 12 5 10 6 4C7 -4 3 -9 0 -15Z M-6 4C-11 -1 -10 -10 -6 -16C-6 -10 -4 -5 0 -2 M6 4C11 -1 10 -10 6 -16C6 -10 4 -5 0 -2 M0 12V24 M0 22C-5 22 -10 18 -12 12C-7 13 -3 16 0 22 M0 22C5 22 10 18 12 12C7 13 3 16 0 22";

/** Ottoman tulip between two hairlines: the quiet break between chapters. */
export default function KinaTulipDivider({ className }: KinaTulipDividerProps) {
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
    <div className={`sk-divider ${className ?? ""}`} aria-hidden="true">
      {line(false)}
      <motion.svg
        viewBox="-16 -20 32 48"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: reduced ? 0.01 : 1.2, ease: INVITE_EASE }}
      >
        <path d={TULIP} />
      </motion.svg>
      {line(true)}
    </div>
  );
}
