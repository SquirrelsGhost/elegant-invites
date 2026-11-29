import type { CSSProperties } from "react";
import RoseGlyph, { RoseDefs } from "@/components/invite/gul/RoseGlyph";

const RING = 174;
const LEAF = "M0 0C8 -8 10 -22 0 -33C-10 -22 -8 -8 0 0Z";
const at = (angle: number, radius = RING) => {
  const rad = (angle * Math.PI) / 180;
  return `${(Math.sin(rad) * radius).toFixed(1)} ${(-Math.cos(rad) * radius).toFixed(1)}`;
};

/** Leaves every 9° around the ring, leaving the crown open; `order` counts outwards from the roses at the foot. */
const LEAVES = Array.from({ length: 40 }, (_, k) => k * 9)
  .filter((angle) => angle > 14 && angle < 346)
  .map((angle, k) => ({ angle, lean: k % 2 === 0 ? 52 : 128, order: Math.round(Math.abs(180 - angle) / 9), dark: k % 3 === 0 }));

const ROSES = [
  { angle: 180, size: 36, fromLayer: 0, turn: 12 },
  { angle: 157, size: 24, fromLayer: 1, turn: 40 },
  { angle: 204, size: 26, fromLayer: 1, turn: -30 },
  { angle: 139, size: 14, fromLayer: 3, turn: 0 },
  { angle: 222, size: 15, fromLayer: 3, turn: 60 },
] as const;

/** A wreath of leaves that grows up both sides from a posy of roses; drawn behind the bride's name. */
export default function RoseWreath() {
  return (
    <svg viewBox="-215 -215 430 430" className="gb-wreath" aria-hidden="true">
      <RoseDefs />
      <circle className="gb-wreath-stem" r={RING} pathLength={1} transform="rotate(100)" />
      {LEAVES.map((leaf) => (
        <g key={leaf.angle} transform={`translate(${at(leaf.angle)}) rotate(${leaf.angle + leaf.lean})`}>
          <path className={`gb-leaf ${leaf.dark ? "gb-leaf-dark" : ""}`} d={LEAF} style={{ "--i": leaf.order } as CSSProperties} />
        </g>
      ))}
      {ROSES.map((rose, i) => (
        <g key={rose.angle} transform={`translate(${at(rose.angle, RING - 2)})`}>
          <g className="gb-pop" style={{ "--i": i } as CSSProperties}>
            <RoseGlyph size={rose.size} fromLayer={rose.fromLayer} turn={rose.turn} />
          </g>
        </g>
      ))}
    </svg>
  );
}
