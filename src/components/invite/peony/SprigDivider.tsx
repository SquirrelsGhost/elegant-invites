// Needs in-view detection so the sprig grows when the divider scrolls into view
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INVITE_EASE } from "@/lib/inviteTheme";

const LEAF = "M0 0C6 -5 14 -5 20 0C14 5 6 5 0 0Z";
const LEAVES = [
  { x: 40, y: 18, turn: -150 },
  { x: 62, y: 17, turn: 150 },
  { x: 84, y: 20, turn: -152 },
  { x: 156, y: 20, turn: -28 },
  { x: 178, y: 17, turn: 30 },
  { x: 200, y: 18, turn: -30 },
] as const;

/** A sage sprig growing out to both sides of a small rose dab, used between the chapters. */
export default function SprigDivider() {
  const reduced = useReducedMotion();
  const view = { once: true, margin: "0px 0px -12% 0px" };

  return (
    <div className="pa-divider" aria-hidden="true">
      <svg viewBox="0 0 240 40">
        <motion.path
          className="pa-divider-stem"
          d="M120 20C100 14 70 25 22 18M120 20C140 14 170 25 218 18"
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={view}
          transition={{ duration: 1.6, ease: INVITE_EASE }}
        />
        <g filter="url(#pa-wet-edge)">
          {LEAVES.map((leaf, i) => (
            <g key={leaf.x} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.turn})`}>
              <motion.path
                className="pa-divider-leaf"
                d={LEAF}
                initial={reduced ? false : { scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 0.85 }}
                viewport={view}
                transition={{ duration: 0.9, ease: INVITE_EASE, delay: 0.5 + Math.abs(2.5 - i) * 0.16 }}
              />
            </g>
          ))}
          <motion.circle
            className="pa-divider-dab"
            cx="120"
            cy="20"
            r="6.5"
            initial={reduced ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={view}
            transition={{ duration: 0.9, ease: INVITE_EASE, delay: 0.2 }}
          />
        </g>
      </svg>
    </div>
  );
}
