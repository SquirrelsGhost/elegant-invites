// Needs Framer Motion variants so cypresses and tulips grow out of the meadow
"use client";

import { motion } from "framer-motion";
import { KOSK_GROW, KOSK_POP } from "@/components/invite/ferman/koskMotion";

const CYPRESSES: readonly [number, number][] = [
  [104, 1],
  [140, 0.78],
  [500, 0.8],
  [538, 1.04],
];
const TULIPS = Array.from({ length: 11 }, (_, i) => ({ x: 36 + i * 57, height: 22 + ((i * 7) % 3) * 7 }));

/** Cypresses, blossom trees and a border of tulips in front of the pavilion. */
export default function KoskGarden() {
  return (
    <g>
      {[70, 580].map((cx, i) => (
        <motion.g key={cx} variants={KOSK_POP} custom={i + 3} style={{ originY: 1 }}>
          <path className="sf-garden-trunk" d={`M${cx} 322 V286`} />
          <circle className="sf-garden-blossom" cx={cx} cy="272" r="26" />
          <path className="sf-garden-petals" d={`M${cx - 12} 262 h.1 M${cx + 8} 258 h.1 M${cx - 2} 274 h.1 M${cx + 13} 276 h.1 M${cx - 14} 280 h.1 M${cx + 2} 288 h.1 M${cx - 4} 254 h.1`} />
        </motion.g>
      ))}

      {CYPRESSES.map(([x, size], i) => (
        <motion.g key={x} variants={KOSK_GROW} custom={i} style={{ originY: 1 }}>
          <path className="sf-garden-cypress" d={`M${x} 322 C${x - 16 * size} ${322 - 44 * size} ${x - 11 * size} ${322 - 100 * size} ${x} ${322 - 134 * size} C${x + 11 * size} ${322 - 100 * size} ${x + 16 * size} ${322 - 44 * size} ${x} 322 Z`} />
          <path className="sf-garden-vein" d={`M${x} 318 V${322 - 112 * size}`} />
        </motion.g>
      ))}

      {TULIPS.map((tulip, i) => {
        const top = 386 - tulip.height;
        return (
          <motion.g key={tulip.x} variants={KOSK_GROW} custom={i + 5} style={{ originY: 1 }}>
            <path className="sf-garden-stem" d={`M${tulip.x} 386 V${top} M${tulip.x} 380 q-10 -4 -11 -14 q9 2 11 10 M${tulip.x} 376 q9 -3 10 -12 q-8 2 -10 9`} />
            <path className={i % 3 === 1 ? "sf-garden-tulip sf-garden-tulip-gold" : "sf-garden-tulip"} d={`M${tulip.x} ${top + 2} c-7 -3 -7 -13 -5 -18 l5 6 l5 -6 c2 5 2 15 -5 18 Z`} />
          </motion.g>
        );
      })}
    </g>
  );
}
