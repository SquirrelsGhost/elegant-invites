// Needs in-view detection so the bulbs switch on one after another as dusk arrives
"use client";

import { motion, useReducedMotion } from "framer-motion";

interface Strand {
  d: string;
  bulbs: readonly (readonly [number, number])[];
}

/** Points on a quadratic curve from (x0,y0) to (x1,y1) sagging through the control point. */
function sag(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, count: number): Strand {
  const bulbs = Array.from({ length: count }, (_, i) => {
    const t = (i + 1) / (count + 1);
    const u = 1 - t;
    return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1] as const;
  });
  return { d: `M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`, bulbs };
}

const STRANDS: readonly Strand[] = [sag(-20, 10, 300, 150, 620, 30, 9), sag(-20, 70, 320, 190, 620, 96, 8)];

/** Festoon lights strung across the evening sky. */
export default function StringLights() {
  const reduced = useReducedMotion();

  return (
    <svg viewBox="0 0 600 200" preserveAspectRatio="xMidYMid slice" className="ab-lights" aria-hidden="true">
      {STRANDS.map((strand, s) => (
        <g key={strand.d}>
          <path d={strand.d} className="ab-wire" />
          {strand.bulbs.map(([x, y], i) => (
            <motion.g
              key={`${x}-${y}`}
              initial={reduced ? false : { opacity: 0.12 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -25% 0px" }}
              transition={{ duration: 0.5, delay: 0.25 + s * 0.4 + i * 0.16 }}
            >
              <circle cx={x} cy={y + 7} r="13" className="ab-bulb-glow" style={{ animationDelay: `${(i * 0.7 + s) % 4}s` }} />
              <path d={`M${x} ${y} v3`} className="ab-wire" />
              <circle cx={x} cy={y + 7} r="3.6" className="ab-bulb" />
            </motion.g>
          ))}
        </g>
      ))}
    </svg>
  );
}
