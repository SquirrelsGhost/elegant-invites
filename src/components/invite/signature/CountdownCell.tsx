// Needs Framer Motion presence to roll each digit when the value changes
"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface CountdownCellProps {
  value: number;
  label: string;
}

export default function CountdownCell({ value, label }: CountdownCellProps) {
  const reduced = useReducedMotion();
  const text = String(value).padStart(2, "0");

  return (
    <div className="inv-count-cell">
      <span className="inv-count-num font-editorial" aria-hidden="true">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            initial={reduced ? false : { y: "70%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { y: "-70%", opacity: 0 }}
            transition={{ duration: 0.55, ease: INVITE_EASE }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="sr-only">
        {value} {label}
      </span>
      <p className="inv-eyebrow mt-1.5 !text-[9px] !tracking-[0.24em]" aria-hidden="true">
        {label}
      </p>
    </div>
  );
}
