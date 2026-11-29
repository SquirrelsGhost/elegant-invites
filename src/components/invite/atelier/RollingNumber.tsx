// Needs in-view detection to roll each digit into place like a split-flap counter
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface RollingNumberProps {
  /** Digits only, e.g. "29". */
  value: string;
  delay?: number;
}

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;

export default function RollingNumber({ value, delay = 0 }: RollingNumberProps) {
  const reduced = useReducedMotion();

  return (
    <span className="am-roll" role="text" aria-label={value}>
      {Array.from(value).map((char, i) => {
        const target = `${-Number(char) * 10}%`;
        return (
          <span key={`${char}-${i}`} className="am-roll-window" aria-hidden="true">
            <motion.span
              className="am-roll-reel"
              initial={reduced ? { y: target } : { y: "0%" }}
              whileInView={{ y: target }}
              viewport={{ once: true, margin: "0px 0px -12% 0px" }}
              transition={{ duration: 1.5 + i * 0.25, ease: INVITE_EASE, delay: delay + i * 0.08 }}
            >
              {DIGITS.map((digit) => (
                <span key={digit}>{digit}</span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
