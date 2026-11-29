// Needs Framer Motion whileInView to raise the wordmark letter by letter as the page closes
"use client";

import { motion, type Variants } from "framer-motion";

interface FooterWordmarkProps {
  name: string;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const WORDMARK: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.05 } },
};

const LETTER: Variants = {
  hidden: { y: "112%", rotate: 9, opacity: 0 },
  shown: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 1.1, ease: EDITORIAL_EASE } },
};

export default function FooterWordmark({ name }: FooterWordmarkProps) {
  const words = name.split(" ");

  return (
    <motion.p
      aria-label={name}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
      variants={WORDMARK}
      className="font-editorial text-[clamp(3.1rem,12vw,10rem)] font-medium leading-[0.95] tracking-[-0.02em] text-[var(--ink)]"
    >
      {words.map((word, w) => (
        <span key={`${word}-${w}`} aria-hidden="true" className="inline-block whitespace-nowrap">
          {Array.from(word).map((letter, i) => (
            <span key={`${letter}-${i}`} className="hx-word-mask">
              <motion.span
                variants={LETTER}
                className={`inline-block origin-bottom-left ${w > 0 ? "hx-foil-text italic" : ""}`}
              >
                {letter}
              </motion.span>
            </span>
          ))}
          {w < words.length - 1 && <span className="inline-block w-[0.22em]" />}
        </span>
      ))}
    </motion.p>
  );
}
