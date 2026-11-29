// Needs scroll-linked motion values to slide the headlands apart in parallax
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface AmalfiVistaProps {
  progress: MotionValue<number>;
  still: boolean;
}

/** Deterministic sun glitter on the water: one patch beside the cape, a wide one below the sun. */
function glints(count: number, centre: number, reach: number, seed: number) {
  return Array.from({ length: count }, (_, i) => {
    const depth = ((i * 37 + seed) % 100) / 100;
    const spread = reach * (0.2 + depth);
    const offset = (((i * 61 + seed) % 100) / 100 - 0.5) * 2 * spread;
    return { x: centre + offset, y: 208 + depth * 150, length: 8 + depth * 34 + (i % 4) * 5, delay: ((i * 13 + seed) % 40) / 10 };
  });
}
const GLINTS = [...glints(26, 420, 150, 0), ...glints(40, 1280, 330, 7)];

/** [x, y, width, height, tone] of the pastel houses stacked on the cape. */
const HOUSES: readonly (readonly [number, number, number, number, number])[] = [
  [236, 226, 14, 12, 0], [252, 216, 16, 14, 1], [270, 210, 13, 12, 0], [286, 204, 18, 15, 2], [306, 202, 14, 13, 0], [322, 206, 17, 14, 1], [341, 208, 13, 12, 0], [356, 214, 16, 14, 0], [374, 222, 14, 12, 2], [390, 230, 16, 13, 0],
  [408, 242, 13, 11, 1], [262, 232, 15, 12, 0], [300, 222, 16, 13, 1], [330, 226, 14, 12, 0], [360, 234, 15, 12, 2], [384, 246, 14, 11, 0], [280, 246, 14, 11, 0], [316, 244, 15, 12, 0], [344, 250, 13, 11, 1],
];
const HOUSE_TONES = ["#FBF7EA", "#F4D9C0", "#F6E7A8"] as const;

/** The view from the terrace: hazy headlands, a village on the near cliff and sunlit water. */
export default function AmalfiVista({ progress, still }: AmalfiVistaProps) {
  const farY = useTransform(progress, [0, 1], [0, still ? 0 : 26]);
  const nearY = useTransform(progress, [0, 1], [0, still ? 0 : -34]);

  return (
    <svg viewBox="0 0 2000 400" preserveAspectRatio="xMinYMax slice" className="ab-vista" aria-hidden="true">
      <defs>
        <linearGradient id="ab-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B9DCD6" />
          <stop offset="0.5" stopColor="#8CC4BF" />
          <stop offset="1" stopColor="#6FAFAE" />
        </linearGradient>
      </defs>
      <motion.g style={{ y: farY }}>
        <path d="M1000 204 C1100 198 1180 176 1260 168 C1340 160 1400 128 1500 122 C1600 116 1680 150 1780 160 C1860 168 1930 150 2000 146 L2000 204Z" fill="#D5E6DF" />
        <path d="M250 204 C300 196 340 176 400 170 C470 163 520 140 600 132 C680 124 740 150 800 170 C850 188 900 200 950 204Z" fill="#C3DBD3" />
      </motion.g>
      <rect y="200" width="2000" height="200" fill="url(#ab-water)" />
      <g className="ab-glints">
        {GLINTS.map((glint) => (
          <path key={`${glint.x}-${glint.y}`} d={`M${glint.x - glint.length / 2} ${glint.y} h${glint.length}`} style={{ animationDelay: `${glint.delay}s` }} />
        ))}
      </g>
      <motion.g style={{ y: nearY }}>
        <g transform="translate(-256 0)">
        <path d="M0 290 C110 262 200 204 310 198 C380 195 420 232 470 258 C500 274 520 290 540 400 L0 400Z" fill="#8DB3A0" />
        <path d="M0 330 C120 300 230 262 330 262 C400 262 450 290 500 330 C520 350 532 372 540 400 L0 400Z" fill="#7FA893" />
        {HOUSES.map(([x, y, w, h, tone]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} fill={HOUSE_TONES[tone]} />
        ))}
        <path d="M300 190 h18 v-4 a9 9 0 0 0 -18 0Z M321 176 h6 v16 h-6Z" fill="#FBF7EA" />
        <path d="M226 240 q4 -28 8 0Z M248 250 q3 -22 6 0Z M424 262 q4 -26 8 0Z M298 262 q3 -20 6 0Z M372 264 q4 -24 8 0Z M444 276 q3 -20 6 0Z" fill="#587A62" />
        </g>
      </motion.g>
    </svg>
  );
}
