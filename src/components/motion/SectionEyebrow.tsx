// Needs Framer Motion whileInView to spin the gold diamond in and draw the hairline
"use client";

import { motion } from "framer-motion";

interface SectionEyebrowProps {
  text: string;
  className?: string;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SectionEyebrow({ text, className = "" }: SectionEyebrowProps) {
  return (
    <motion.p
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.8 }}
      className={`inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase text-[var(--accent)] ${className}`}
    >
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { rotate: -135, scale: 0, opacity: 0 },
          shown: { rotate: 45, scale: 1, opacity: 1, transition: { duration: 0.9, ease: EDITORIAL_EASE } },
        }}
        className="h-1.5 w-1.5 bg-[var(--accent)]"
      />
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { scaleX: 0, opacity: 0 },
          shown: { scaleX: 1, opacity: 1, transition: { duration: 0.9, delay: 0.1, ease: EDITORIAL_EASE } },
        }}
        className="h-px w-8 origin-left bg-gradient-to-r from-[var(--accent)] to-transparent"
      />
      <motion.span
        variants={{
          hidden: { opacity: 0, letterSpacing: "0.5em", x: 10 },
          shown: {
            opacity: 1,
            letterSpacing: "0.26em",
            x: 0,
            transition: { duration: 1, delay: 0.15, ease: EDITORIAL_EASE },
          },
        }}
      >
        {text}
      </motion.span>
    </motion.p>
  );
}
