// Needs Framer Motion to stagger each letter into focus
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface VelvetLettersProps {
  text: string;
  play: boolean;
  delay?: number;
  className?: string;
}

export default function VelvetLetters({ text, play, delay = 0, className }: VelvetLettersProps) {
  const reduced = useReducedMotion();
  const hidden = reduced ? { opacity: 0 } : { opacity: 0, y: "0.45em", rotateX: -55, filter: "blur(14px)" };
  const shown = { opacity: 1, y: "0em", rotateX: 0, filter: "blur(0px)" };

  return (
    <span className={className} aria-label={text} role="text">
      {Array.from(text).map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          aria-hidden="true"
          className="vc-letter"
          initial={hidden}
          animate={play ? shown : hidden}
          transition={{ duration: 1.5, ease: INVITE_EASE, delay: delay + i * 0.09 }}
        >
          {char === " " ? " " : char}
        </motion.span>
      ))}
    </span>
  );
}
