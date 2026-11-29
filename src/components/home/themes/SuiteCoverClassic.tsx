// Needs Framer Motion variants so each signature suite preview opens the way its real invitation does
"use client";

import { motion, type TargetAndTransition, type Variants } from "framer-motion";
import type { ClassicCoverKind } from "@/components/home/themes/suiteCoverScenes";

interface SuiteCoverClassicProps {
  kind: ClassicCoverKind;
  delay?: number;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** How one half of the cover leaves the card; dir is -1 for the left half and 1 for the right. */
const OPENINGS: Record<ClassicCoverKind, (dir: -1 | 1) => TargetAndTransition> = {
  velvet: () => ({ scaleX: 0 }),
  bosphorus: (dir) => ({ rotateY: dir * 112 }),
  amalfi: (dir) => ({ x: `${dir * 103}%` }),
  obsidian: (dir) => ({ x: `${dir * 78}%`, y: "16%", rotate: dir * 15, opacity: 0 }),
  atelier: () => ({ scale: 2.8, opacity: 0 }),
};

function leaf(kind: ClassicCoverKind, dir: -1 | 1): Variants {
  return {
    hidden: { x: "0%", y: "0%", scale: 1, scaleX: 1, rotateY: 0, rotate: 0, opacity: 1 },
    shown: (delay: number) => ({
      ...OPENINGS[kind](dir),
      transition: { duration: kind === "obsidian" ? 0.9 : 1.2, delay: delay + 0.6, ease: EDITORIAL_EASE },
    }),
  };
}

/** The seal lifts off first; the gallery's framed piece instead grows as the guest walks up to it. */
function seal(kind: ClassicCoverKind): Variants {
  const walkIn = kind === "atelier";
  return {
    hidden: { scale: 1, opacity: 1, rotate: 0 },
    shown: (delay: number) => ({
      scale: walkIn ? 3.4 : 1.8,
      opacity: 0,
      rotate: walkIn ? 0 : 30,
      transition: walkIn
        ? { duration: 1.2, delay: delay + 0.6, ease: EDITORIAL_EASE }
        : { duration: 0.6, delay: delay + 0.28, ease: "easeOut" },
    }),
  };
}

/** Curtain, palace doors, tile wall, obsidian slab or gallery room: the cover a signature suite card opens with. */
export default function SuiteCoverClassic({ kind, delay = 0 }: SuiteCoverClassicProps) {
  return (
    <span aria-hidden="true" className={`hx-cover hx-cover-${kind}`}>
      <motion.span variants={leaf(kind, -1)} custom={delay} className="hx-cover-leaf hx-cover-leaf-left">
        {kind === "obsidian" && (
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="hx-cover-crack">
            <path d="M86 0L100 22L80 45L96 70L84 100M100 22L72 30L60 26M80 45L58 56M96 70L70 78L52 74" />
          </svg>
        )}
      </motion.span>
      <motion.span variants={leaf(kind, 1)} custom={delay} className="hx-cover-leaf hx-cover-leaf-right" />
      <motion.span variants={seal(kind)} custom={delay} className="hx-cover-seal" />
    </span>
  );
}
