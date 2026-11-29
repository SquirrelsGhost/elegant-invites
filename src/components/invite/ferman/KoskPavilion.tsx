// Needs Framer Motion variants: walls rise, domes settle and pennants unfurl one after another
"use client";

import { motion } from "framer-motion";
import { KOSK_POP, KOSK_RISE } from "@/components/invite/ferman/koskMotion";

const ARCH = "v-44 c0 -16 16 -22 18 -30 c2 8 18 14 18 30 v44 Z";
const CRESCENT = "a7 7 0 1 0 6.5 10.5 a5.4 5.4 0 1 1 -6.5 -10.5 Z";

/** The pavilion itself, drawn flat and outlined the way court miniaturists painted architecture. */
export default function KoskPavilion() {
  return (
    <g className="sf-kosk">
      <motion.g variants={KOSK_RISE} custom={2}>
        {[176, 450].map((x) => (
          <g key={x}>
            <rect className="sf-kosk-wall" x={x} y="196" width="14" height="112" />
            <path className="sf-kosk-lapis" d={`M${x - 3} 196 L${x + 7} 150 L${x + 17} 196 Z`} />
            <rect className="sf-kosk-gold" x={x - 3} y="222" width="20" height="4" />
            <path className="sf-kosk-flag" d={`M${x + 7} 150 V128 L${x + 30} 135 L${x + 7} 142`} />
          </g>
        ))}
      </motion.g>

      <motion.g variants={KOSK_RISE} custom={3}>
        {[190, 390].map((x) => (
          <g key={x}>
            <rect className="sf-kosk-wall" x={x} y="246" width="60" height="62" />
            <rect className="sf-kosk-tile" x={x} y="246" width="60" height="9" />
            <path className="sf-kosk-night" d={`M${x + 12} 306 ${ARCH}`} />
            <path className="sf-kosk-lattice" d={`M${x + 12} 276 h36 M${x + 12} 290 h36 M${x + 24} 262 v44 M${x + 36} 262 v44`} />
          </g>
        ))}
      </motion.g>

      <motion.g variants={KOSK_RISE} custom={4}>
        <rect className="sf-kosk-wall" x="250" y="200" width="140" height="108" />
        <rect className="sf-kosk-tile" x="250" y="200" width="140" height="14" />
        <path className="sf-kosk-zigzag" d="M250 207 l10 -5 l10 5 l10 -5 l10 5 l10 -5 l10 5 l10 -5 l10 5 l10 -5 l10 5 l10 -5 l10 5 l10 -5 l10 5" />
        <path className="sf-kosk-night" d={`M262 306 ${ARCH}`} />
        <path className="sf-kosk-door" d={`M302 306 ${ARCH}`} />
        <path className="sf-kosk-night" d={`M342 306 ${ARCH}`} />
        <path className="sf-kosk-curtain" d="M302 262 C308 280 312 292 304 306 M338 262 C332 280 328 292 336 306" />
        <circle className="sf-kosk-lamp" cx="320" cy="258" r="3.6" />
        <rect className="sf-kosk-step" x="180" y="306" width="280" height="10" />
        <rect className="sf-kosk-step" x="166" y="316" width="308" height="8" />
      </motion.g>

      {[
        { cx: 220, d: "M192 246 C192 208 248 208 248 246 Z", top: 217, order: 0 },
        { cx: 420, d: "M392 246 C392 208 448 208 448 246 Z", top: 217, order: 1 },
        { cx: 320, d: "M254 200 C254 128 386 128 386 200 Z", top: 146, order: 2 },
      ].map((dome) => (
        <motion.g key={dome.cx} variants={KOSK_POP} custom={dome.order} style={{ originY: 1 }}>
          <path className={dome.cx === 320 ? "sf-kosk-lapis" : "sf-kosk-teal"} d={dome.d} />
          {dome.cx === 320 && <path className="sf-kosk-rib" d="M320 146 V200 M290 154 C282 170 280 186 280 200 M350 154 C358 170 360 186 360 200" />}
          <path className="sf-kosk-alem" d={`M${dome.cx} ${dome.top} V${dome.top - 16}`} />
          <path className="sf-kosk-gold" d={`M${dome.cx} ${dome.top - 30} ${CRESCENT}`} />
        </motion.g>
      ))}
    </g>
  );
}
