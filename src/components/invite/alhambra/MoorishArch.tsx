// Needs Framer Motion to draw the horseshoe arch once the screen has opened
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface MoorishArchProps {
  play: boolean;
}

const LINES = [
  { d: "M56 400V236L44 224A122 122 0 1 1 256 224L244 236V400", delay: 0.2, duration: 3 },
  { d: "M14 400V14H286V400", delay: 0.6, duration: 3 },
  { d: "M38 236H64M236 236H262", delay: 1.6, duration: 0.8 },
] as const;

/** Horseshoe arch inside its rectangular frame (alfiz), with a beaded inner rim. */
export default function MoorishArch({ play }: MoorishArchProps) {
  const reduced = useReducedMotion();

  return (
    <svg viewBox="0 0 300 400" className="as-arch" aria-hidden="true">
      {LINES.map((line) => (
        <motion.path
          key={line.d}
          className="as-arch-line"
          d={line.d}
          initial={reduced ? false : { pathLength: 0, opacity: 0 }}
          animate={play ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: line.duration, delay: line.delay, ease: INVITE_EASE }}
        />
      ))}
      <motion.path
        className="as-arch-beads"
        d="M53 219A112 112 0 1 1 247 219"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: play ? 1 : 0 }}
        transition={{ duration: 1.8, delay: 2 }}
      />
    </svg>
  );
}
