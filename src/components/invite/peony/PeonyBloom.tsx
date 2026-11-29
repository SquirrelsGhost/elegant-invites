import type { CSSProperties } from "react";
import { buildPeony, LEAF_PATH } from "@/components/invite/peony/peonyShapes";

interface PeonyBloomProps {
  className?: string;
  /** False shows only the pencil sketch (or nothing); true lets the watercolour flow into every petal. */
  painted: boolean;
  /** 4 is a full flower, fewer rings give a bud. */
  layers?: number;
  seed?: number;
  /** Angles (degrees) of the leaves around the flower. */
  leaves?: readonly number[];
  /** Seconds before the paint starts to flow. */
  delay?: number;
}

const STAMENS = [0, 60, 120, 180, 240, 300] as const;

/** A watercolour peony: pencil outline, translucent petals that multiply where they overlap, sage leaves. Needs PeonyDefs once on the page. */
export default function PeonyBloom({ className, painted, layers = 4, seed = 7, leaves = [], delay = 0 }: PeonyBloomProps) {
  const petals = buildPeony(layers, seed);

  return (
    <svg viewBox="-110 -110 220 220" className={`pa-bloom ${className ?? ""}`} data-painted={painted} style={{ "--d": `${delay}s` } as CSSProperties} aria-hidden="true">
      <g filter="url(#pa-wet-edge)">
        {leaves.map((angle, i) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path className="pa-leaf" d={LEAF_PATH} style={{ "--i": i } as CSSProperties} />
          </g>
        ))}
        {petals.map((petal, i) => (
          <g key={i} transform={`rotate(${petal.rotate})`}>
            <path className="pa-petal" d={petal.d} fill={petal.fill} style={{ "--i": i } as CSSProperties} />
          </g>
        ))}
        <g className="pa-stamens">
          {STAMENS.map((angle) => (
            <circle key={angle} cx="0" cy="-6" r="2.2" transform={`rotate(${angle})`} />
          ))}
        </g>
      </g>
      <g className="pa-pencil">
        {leaves.map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path d={`${LEAF_PATH}M0 -54V-100`} />
          </g>
        ))}
        {petals.map((petal, i) => (
          <g key={i} transform={`rotate(${petal.rotate})`}>
            <path d={petal.d} />
          </g>
        ))}
      </g>
    </svg>
  );
}
