import { LEAF_GREENS, LEMON_PATH, leafPath } from "@/components/invite/amalfi/botanicalShapes";

interface LemonBranchProps {
  className?: string;
}

/** [x, y, angle, length] */
const LEAVES: readonly (readonly [number, number, number, number])[] = [
  [40, 18, 35, 62], [70, 36, -20, 56], [100, 62, 80, 60], [120, 60, -35, 58], [150, 62, 10, 54],
  [190, 62, -30, 52], [215, 60, 20, 58], [140, 112, 110, 62], [152, 132, 0, 60], [168, 165, 60, 56],
  [160, 150, 150, 58], [130, 172, 100, 50], [108, 205, 160, 54], [180, 200, 20, 58], [186, 240, 95, 56],
  [190, 270, 60, 60], [190, 268, 120, 52], [100, 235, 70, 46], [215, 60, 100, 44],
];

/** [x, y, rotation] measured at the stalk */
const LEMONS: readonly (readonly [number, number, number])[] = [
  [222, 70, -8],
  [100, 240, 10],
  [192, 276, -5],
];

/** A hanging lemon branch, drawn from the top-left corner; mirror it with CSS for the right side. */
export default function LemonBranch({ className }: LemonBranchProps) {
  return (
    <svg viewBox="0 0 300 360" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="ab-lemon" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#FFF0A0" />
          <stop offset="0.45" stopColor="#F0CB3F" />
          <stop offset="1" stopColor="#CF9A1C" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#6B5A3A" strokeWidth="3" strokeLinecap="round">
        <path d="M-10 -10 C60 30 110 60 150 130 C175 175 185 215 190 270" />
        <path d="M95 62 C130 58 170 70 215 60 M160 150 C130 170 110 200 100 235" strokeWidth="2.2" />
      </g>
      {LEAVES.map(([x, y, angle, length], i) => (
        <g key={`${x}-${y}-${angle}`} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <path d={leafPath(length)} fill={LEAF_GREENS[i % LEAF_GREENS.length]} />
          <path d={`M4 0 H${length - 6}`} stroke="#F1F5E6" strokeWidth="0.8" opacity="0.45" />
        </g>
      ))}
      {LEMONS.map(([x, y, rotation]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rotation})`} className="ab-lemon">
          <path d={LEMON_PATH} fill="url(#ab-lemon)" />
          <path d="M-10 16 C-12 27 -9 38 -3 44" fill="none" stroke="#FFF8C8" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </g>
      ))}
    </svg>
  );
}
