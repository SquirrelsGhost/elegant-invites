import { useId } from "react";
import { BALLOON_SCHEMES, type BalloonSchemeName } from "@/components/invite/balloon/balloonPalette";

interface HotAirBalloonProps {
  scheme: BalloonSchemeName;
  /** Show the burner flame under the mouth. */
  flame?: boolean;
  /** Paint a round cream plate on the envelope, to carry a monogram. */
  plate?: boolean;
  className?: string;
}

const GORE_EDGES = [-1, -0.68, -0.36, 0, 0.36, 0.68, 1];

/** Left-to-right position of a gore seam, as a curve from the crown to the mouth of the envelope. */
function seam(k: number, reverse = false): string {
  const points = [`${60 + k * 64} 16`, `${60 + k * 60} 88`, `${60 + k * 14} 126`];
  return reverse ? `C${points[1]} ${points[0]} 60 4` : `C${points[0]} ${points[1]} ${points[2]}`;
}

const OUTLINE = `M60 4 ${seam(1)} H46 ${seam(-1, true)} Z`;
const GORES = GORE_EDGES.slice(0, -1).map((k, i) => `M60 4 ${seam(k)} H${60 + GORE_EDGES[i + 1] * 14} ${seam(GORE_EDGES[i + 1], true)} Z`);

/** A striped hot-air balloon with basket; colours come from a named scheme. */
export default function HotAirBalloon({ scheme, flame = false, plate = false, className }: HotAirBalloonProps) {
  const id = useId();
  const colors = BALLOON_SCHEMES[scheme];

  return (
    <svg className={className ? `kb-balloon ${className}` : "kb-balloon"} viewBox="0 0 120 172" aria-hidden="true">
      <defs>
        <clipPath id={`${id}c`}>
          <path d={OUTLINE} />
        </clipPath>
        <radialGradient id={`${id}s`} cx="0.32" cy="0.26" r="0.85">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#1b1f44" stopOpacity="0.32" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        {GORES.map((d, i) => (
          <path key={d} d={d} fill={colors.gores[i % 2]} />
        ))}
        <path d="M0 66 Q60 84 120 66 V78 Q60 96 0 78 Z" fill={colors.band} />
        <path d="M0 69.5 Q60 87.5 120 69.5 M0 74.5 Q60 92.5 120 74.5" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="0.8" strokeDasharray="2 3" />
        {plate && <circle cx="60" cy="42" r="19" fill="#FFF6E6" stroke={colors.band} strokeWidth="2.2" />}
        {plate && <circle cx="60" cy="42" r="15.5" fill="none" stroke={colors.skirt} strokeOpacity="0.35" strokeWidth="0.6" />}
        <rect width="120" height="130" fill={`url(#${id}s)`} />
      </g>
      <path d="M46 126 H74 L70.5 135 H49.5 Z" fill={colors.skirt} />
      <path className="kb-balloon-rope" d="M50 135 L52 152 M70 135 L68 152 M57 135 L57 152 M63 135 L63 152" />
      {flame && <path className="kb-flame" d="M60 150 C54 144 57 138 60 130 C63 138 66 144 60 150 Z" />}
      <rect className="kb-balloon-basket" x="50" y="152" width="20" height="15" rx="2.5" />
      <path className="kb-balloon-weave" d="M50 157 H70 M50 162 H70 M55 152 V167 M60 152 V167 M65 152 V167" />
      <rect className="kb-balloon-rim" x="48.5" y="150.5" width="23" height="3.4" rx="1.7" />
    </svg>
  );
}
