// Needs Framer Motion to stage the miniature when it scrolls into view
"use client";

import { motion, useReducedMotion } from "framer-motion";
import KoskGarden from "@/components/invite/ferman/KoskGarden";
import KoskPavilion from "@/components/invite/ferman/KoskPavilion";
import { KOSK_RISE } from "@/components/invite/ferman/koskMotion";

const CLOUD = "M0 14 C2 4 14 2 18 9 C22 -2 40 -2 42 9 C50 4 60 8 58 16 C66 18 64 28 54 26 C50 32 38 32 34 26 C28 33 14 32 12 25 C2 27 -4 20 0 14 Z";

/** The venue as a page from a festival book: gold-leaf sky, pastel hills, a domed pavilion among cypresses and tulips. */
export default function KoskMiniature() {
  const reduced = useReducedMotion();

  return (
    <div className="sf-mini">
      <motion.svg
        viewBox="0 0 640 400"
        aria-hidden="true"
        initial={reduced ? "shown" : "hidden"}
        whileInView="shown"
        viewport={{ once: true, margin: "0px 0px -18% 0px" }}
      >
        <rect className="sf-mini-sky" width="640" height="400" />
        <circle className="sf-mini-sun" cx="320" cy="150" r="118" />
        <g className="sf-mini-clouds">
          <path d={CLOUD} transform="translate(60 46) scale(1.5)" />
          <path d={CLOUD} transform="translate(470 34) scale(1.2)" />
          <path d={CLOUD} transform="translate(280 22) scale(0.8)" />
        </g>
        <motion.path className="sf-mini-hill sf-mini-hill-far" variants={KOSK_RISE} custom={0} d="M0 262 C70 176 170 168 246 228 C320 150 430 154 500 214 C552 172 608 180 640 204 V400 H0 Z" />
        <motion.path className="sf-mini-hill sf-mini-hill-mid" variants={KOSK_RISE} custom={1} d="M0 296 C110 228 220 236 320 276 C420 226 540 236 640 286 V400 H0 Z" />
        <KoskPavilion />
        <motion.path className="sf-mini-hill sf-mini-hill-near" variants={KOSK_RISE} custom={2} d="M0 334 C160 310 480 310 640 334 V400 H0 Z" />
        <KoskGarden />
      </motion.svg>
    </div>
  );
}
