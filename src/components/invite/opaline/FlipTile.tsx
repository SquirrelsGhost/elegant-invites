// Needs in-view detection to flip the glass tile over like a split-flap display
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface FlipTileProps {
  value: string;
  label: string;
  index: number;
}

/** One glass tile of the date; it tips forward into place when it scrolls into view. */
export default function FlipTile({ value, label, index }: FlipTileProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="oa-tile"
      style={{ transformPerspective: 700 }}
      initial={reduced ? false : { rotateX: -92, opacity: 0, y: 24 }}
      whileInView={{ rotateX: 0, opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -14% 0px" }}
      transition={{ duration: 1.2, ease: INVITE_EASE, delay: index * 0.16 }}
    >
      <span className="oa-tile-value">{value}</span>
      <span className="oa-tile-label">{label}</span>
    </motion.div>
  );
}
