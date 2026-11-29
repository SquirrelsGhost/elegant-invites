// Needs Framer Motion to light the windows of the mansion one after another
"use client";

import { motion, useReducedMotion } from "framer-motion";

const PANES = ["#F2B63C", "#B4372B", "#2F7F7A", "#F2B63C", "#3B4F9A", "#F2B63C", "#2F7F7A", "#B4372B", "#F2B63C"];
const LOWER = PANES.map((fill, i) => ({ fill, d: `M${69 + i * 30} 190 v-24 q8 -13 16 0 v24 Z` }));
const UPPER = ["#B4372B", "#F2B63C", "#2F7F7A"].map((fill, i) => ({ fill, d: `M${170 + i * 24} 128 v-16 q6 -10 12 0 v16 Z` }));

/** The venue as a set piece: a waterside mansion in black hide with coloured glass windows, cypresses and a crescent. */
export default function YaliSilhouette() {
  const reduced = useReducedMotion();
  const light = (order: number) => ({
    initial: { opacity: reduced ? 1 : 0.12 },
    whileInView: { opacity: 1 },
    viewport: { once: true, margin: "0px 0px -20% 0px" },
    transition: { duration: 0.5, delay: 0.5 + order * 0.14 },
  });

  return (
    <svg className="hp-puppet hp-yali" viewBox="0 0 400 250" aria-hidden="true">
      <path className="hp-rod" d="M200 200 V250" />
      <path className="hp-ink" d="M30 204 C16 154 22 94 34 62 C46 94 52 154 38 204 Z M370 204 C356 164 360 112 370 84 C380 112 384 164 370 204 Z" fill="#23514A" />
      <path className="hp-ink" d="M52 204 V134 L124 110 H152 V98 Q200 30 248 98 V110 H276 L348 134 V204 Z" fill="#2A1410" />
      <path className="hp-line" d="M200 64 V44" />
      <path className="hp-ink" d="M200 30 a8 8 0 1 0 7 12 a6 6 0 1 1 -7 -12 Z" fill="#E8B04A" />
      <path className="hp-perf hp-perf-gem" d="M70 142 h.1 M100 142 h.1 M130 142 h.1 M270 142 h.1 M300 142 h.1 M330 142 h.1 M200 86 l4 5 l-4 5 l-4 -5 Z" />
      {UPPER.map((pane, i) => (
        <motion.path key={pane.d} className="hp-pane" d={pane.d} fill={pane.fill} {...light(i + 4)} />
      ))}
      {LOWER.map((pane, i) => (
        <motion.path key={pane.d} className="hp-pane" d={pane.d} fill={pane.fill} {...light(Math.abs(i - 4))} />
      ))}
      <path className="hp-ink" d="M40 204 H360 V212 H40 Z" fill="#2A1410" />
      <path className="hp-wave" d="M20 224 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 M50 238 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" />
    </svg>
  );
}
