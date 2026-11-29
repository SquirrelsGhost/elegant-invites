// Needs a scroll-driven motion value to draw the bride's corner and light its lanterns
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import DrawnStroke, { type LineStroke } from "@/components/invite/kinaSuite/DrawnStroke";

interface PeacockChairProps {
  progress: MotionValue<number>;
}

const f = (n: number) => n.toFixed(1);
const HUB = { x: 500, y: 214 };
const rim = (radius: number, deg: number) => `${f(HUB.x + Math.sin((deg * Math.PI) / 180) * radius)} ${f(HUB.y - 44 - Math.cos((deg * Math.PI) / 180) * radius)}`;
const SPOKES = Array.from({ length: 13 }, (_, i) => -108 + i * 18)
  .map((deg) => `M${HUB.x} ${HUB.y}L${rim(64, deg)}`)
  .join("");
const LOOPS = Array.from({ length: 12 }, (_, i) => -99 + i * 18)
  .map((deg) => `M${rim(66, deg - 9)}Q${rim(84, deg)} ${rim(66, deg + 9)}`)
  .join("");
const vase = (x: number) => `M${x - 14} 300Q${x - 24} 270 ${x - 10} 250H${x + 10}Q${x + 24} 270 ${x + 14} 300Z`;
const stems = (x: number, dir: number) =>
  `M${x} 250C${x - 4 * dir} 200 ${x - 22 * dir} 160 ${x - 44 * dir} 118M${x} 250C${x + 2 * dir} 196 ${x + 6 * dir} 150 ${x + 14 * dir} 100M${x} 250C${x + 8 * dir} 204 ${x + 30 * dir} 172 ${x + 54 * dir} 142`;
const plume = (x: number, y: number, lean: number) =>
  Array.from({ length: 7 }, (_, i) => `M${f(x - lean * i * 2.4)} ${f(y + i * 9)}q${i % 2 ? 9 : -9} -5 ${i % 2 ? 15 : -15} -15`).join("");
const lantern = (x: number) => `M${x - 12} 300V272H${x + 12}V300M${x - 12} 272Q${x} 254 ${x + 12} 272M${x - 4} 300V272M${x + 4} 300V272M${x} 258V250`;

const STROKES: readonly LineStroke[] = [
  { d: "M0 300H1000M372 310Q500 326 628 310", from: 0, to: 0.3 },
  { d: "M400 300V112A100 100 0 0 1 600 112V300M252 300V172A68 68 0 0 1 388 172V300M612 300V172A68 68 0 0 1 748 172V300", from: 0.06, to: 0.46, faint: true },
  { d: "M452 244Q472 272 446 300M548 244Q528 272 554 300M446 300H554M452 244L554 300M548 244L446 300", from: 0.2, to: 0.5 },
  { d: "M438 232Q500 250 562 232M438 232V241Q500 259 562 241V232", from: 0.3, to: 0.56 },
  { d: `M446 230A76 76 0 1 1 554 230M${rim(64, -108)}A64 64 0 0 1 ${rim(64, 108)}`, from: 0.36, to: 0.72 },
  { d: SPOKES, from: 0.46, to: 0.8, faint: true },
  { d: LOOPS, from: 0.56, to: 0.88 },
  { d: `${vase(170)} ${vase(830)} ${stems(170, 1)} ${stems(830, -1)}`, from: 0.3, to: 0.7 },
  {
    d: `${plume(126, 110, 1)}${plume(184, 92, 0)}${plume(224, 134, -1)}${plume(874, 110, -1)}${plume(816, 92, 0)}${plume(776, 134, 1)}`,
    from: 0.6,
    to: 0.94,
    faint: true,
  },
  { d: `${lantern(320)} ${lantern(680)}`, from: 0.5, to: 0.82 },
  { d: "M905 40a24 24 0 1 0 20 38a18 18 0 1 1 -20 -38M70 60v8M66 64h8M300 30v6M297 33h6M690 44v6M687 47h6", from: 0.62, to: 1 },
];

/** The bride's corner in one cream line: a peacock chair before three arches, pampas in vases and lanterns that begin to glow. */
export default function PeacockChair({ progress }: PeacockChairProps) {
  const glow = useTransform(progress, [0.82, 1], [0, 1]);

  return (
    <svg viewBox="0 0 1000 330" className="vc-lineart th-chair" aria-hidden="true">
      <defs>
        <radialGradient id="th-lantern-glow">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.9" />
          <stop offset="0.4" stopColor="#f0a868" stopOpacity="0.32" />
          <stop offset="1" stopColor="#f0a868" stopOpacity="0" />
        </radialGradient>
      </defs>
      <motion.g style={{ opacity: glow }}>
        <circle className="th-lantern-glow" cx="320" cy="284" r="44" fill="url(#th-lantern-glow)" />
        <circle className="th-lantern-glow" cx="680" cy="284" r="44" fill="url(#th-lantern-glow)" />
      </motion.g>
      {STROKES.map((stroke) => (
        <DrawnStroke key={stroke.d.slice(0, 28)} stroke={stroke} progress={progress} />
      ))}
    </svg>
  );
}
