// Needs Framer Motion variants so each suite preview opens like a sealed envelope when it scrolls in
"use client";

import { motion, type Variants } from "framer-motion";

interface EnvelopeCurtainProps {
  envelopeBg: string;
  waxColor: string;
  accent: string;
  delay?: number;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FLAP: Variants = {
  hidden: { y: "0%" },
  shown: (delay: number) => ({
    y: "-104%",
    transition: { duration: 1, delay: delay + 0.5, ease: EDITORIAL_EASE },
  }),
};

const POCKET: Variants = {
  hidden: { y: "0%" },
  shown: (delay: number) => ({
    y: "104%",
    transition: { duration: 1, delay: delay + 0.5, ease: EDITORIAL_EASE },
  }),
};

const SEAL: Variants = {
  hidden: { scale: 1, opacity: 1, rotate: 0 },
  shown: (delay: number) => ({
    scale: 1.9,
    opacity: 0,
    rotate: 40,
    transition: { duration: 0.55, delay: delay + 0.22, ease: "easeOut" },
  }),
};

export default function EnvelopeCurtain({ envelopeBg, waxColor, accent, delay = 0 }: EnvelopeCurtainProps) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[inherit]">
      <motion.span
        variants={POCKET}
        custom={delay}
        className="absolute inset-x-0 bottom-0 h-[58%]"
        style={{ backgroundColor: envelopeBg, boxShadow: `inset 0 1px 0 ${accent}55` }}
      />
      <motion.span
        variants={FLAP}
        custom={delay}
        className="absolute inset-x-0 top-0 h-[64%]"
        style={{
          backgroundColor: envelopeBg,
          clipPath: "polygon(0 0, 100% 0, 100% 66%, 50% 100%, 0 66%)",
          filter: "brightness(1.18)",
        }}
      />
      <motion.span
        variants={SEAL}
        custom={delay}
        className="absolute inset-0 m-auto h-8 w-8 rounded-full"
        style={{
          top: "28%",
          backgroundColor: waxColor,
          boxShadow: `0 0 0 1px ${accent}aa, 0 6px 14px -4px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.3)`,
        }}
      />
    </span>
  );
}
