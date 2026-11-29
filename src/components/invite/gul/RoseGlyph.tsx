import type { CSSProperties } from "react";
import { petalPath, ROSE_LAYERS } from "@/components/invite/gul/rosePetals";

interface RoseGlyphProps {
  x?: number;
  y?: number;
  /** Outer radius in the units of the surrounding SVG. */
  size?: number;
  turn?: number;
  /** Start at this layer to draw a simpler, smaller rose. */
  fromLayer?: number;
  className?: string;
}

/** Gradients for the rose petals; include once in every SVG that draws a RoseGlyph. */
export function RoseDefs() {
  return (
    <defs>
      {ROSE_LAYERS.map((layer, i) => (
        <radialGradient key={i} id={`gb-petal-${i}`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={layer.radius}>
          <stop offset="0.1" stopColor={layer.shade} />
          <stop offset="0.62" stopColor={layer.fill} />
          <stop offset="0.93" stopColor={layer.rim} />
          <stop offset="1" stopColor={layer.fill} />
        </radialGradient>
      ))}
    </defs>
  );
}

/** A garden rose from above, built from layered paper-cut petals. Each layer is a `.gb-layer` so CSS can open it. */
export default function RoseGlyph({ x = 0, y = 0, size = 100, turn = 0, fromLayer = 0, className }: RoseGlyphProps) {
  const layers = ROSE_LAYERS.slice(fromLayer);
  const scale = size / layers[0].radius;

  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale.toFixed(3)})`} className={className}>
      {layers.map((layer, i) => {
        const d = petalPath(layer.radius);
        const index = i + fromLayer;
        return (
          <g key={index} className="gb-layer" style={{ "--i": i, "--c": layer.closed.toFixed(3) } as CSSProperties}>
            {Array.from({ length: layer.petals }, (_, p) => (
              <g key={p} transform={`rotate(${(layer.turn + (360 / layer.petals) * p).toFixed(1)})`}>
                <path className="gb-petal-shadow" d={d} transform="translate(0 2.2)" />
                <path className="gb-petal" d={d} fill={`url(#gb-petal-${index})`} />
              </g>
            ))}
          </g>
        );
      })}
      <circle r="3.2" className="gb-rose-heart" />
    </g>
  );
}
