// Needs Framer Motion variants to raise each word out of a mask, staggered
"use client";

import { motion, type Variants } from "framer-motion";

interface SplitRevealTextProps {
  text: string;
  delay?: number;
  stagger?: number;
  trigger?: "mount" | "view";
  accentAfterDash?: boolean;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DASHES = new Set(["—", "–"]);

const WORD_VARIANTS: Variants = {
  hidden: { y: "112%", rotate: 5, opacity: 0 },
  shown: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 0.95, ease: EDITORIAL_EASE } },
};

export default function SplitRevealText({
  text,
  delay = 0,
  stagger = 0.06,
  trigger = "view",
  accentAfterDash = false,
}: SplitRevealTextProps) {
  const words = text.split(/\s+/).filter(Boolean);
  const dashIdx = accentAfterDash ? words.findIndex((w) => DASHES.has(w)) : -1;
  const container: Variants = {
    hidden: {},
    shown: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const play =
    trigger === "mount"
      ? { animate: "shown" }
      : { whileInView: "shown", viewport: { once: true, amount: 0.6 } };

  return (
    <motion.span variants={container} initial="hidden" {...play}>
      {words.map((word, i) => {
        const isAccent = dashIdx >= 0 && i >= dashIdx;
        return (
          <span key={`${word}-${i}`}>
            <span className="hx-word-mask">
              <motion.span
                variants={WORD_VARIANTS}
                className={`inline-block origin-bottom-left ${isAccent ? "hx-foil-text italic" : ""}`}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </motion.span>
  );
}
