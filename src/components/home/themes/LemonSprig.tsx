interface LemonSprigProps {
  className?: string;
}

const LEAF = "M0 0Q13 -8 30 0Q13 8 0 0Z";
const LEMON = "M0 1C7 1 10 8 9 15C8 23 4 26 0 28C-4 26 -8 23 -9 15C-10 8 -7 1 0 1Z";
const GREENS = ["#5A7452", "#6E8A5E", "#48603F", "#7F9A6C"] as const;

/** [x, y, angle] */
const LEAVES: readonly (readonly [number, number, number])[] = [
  [14, 6, 38], [28, 14, -24], [42, 26, 78], [52, 26, -34], [66, 28, 12],
  [84, 28, -28], [58, 50, 108], [66, 66, 58], [64, 60, 150], [50, 84, 118], [78, 88, 24],
];

/** [x, y, rotation] */
const LEMONS: readonly (readonly [number, number, number])[] = [
  [94, 30, -8],
  [44, 98, 10],
  [82, 112, -5],
];

/** A small hanging lemon branch in the hand of the Amalfi Botanical suite, drawn from the top-left corner. */
export default function LemonSprig({ className = "" }: LemonSprigProps) {
  return (
    <svg viewBox="0 0 120 150" className={className} aria-hidden="true">
      <g fill="none" stroke="#6B5A3A" strokeWidth="1.5" strokeLinecap="round">
        <path d="M-4 -4C26 12 48 26 64 56C74 76 80 94 82 112" />
        <path d="M40 26C56 24 74 30 94 30M68 64C56 72 48 84 44 98" strokeWidth="1.1" />
      </g>
      {LEAVES.map(([x, y, angle], i) => (
        <path
          key={`${x}-${y}-${angle}`}
          d={LEAF}
          fill={GREENS[i % GREENS.length]}
          transform={`translate(${x} ${y}) rotate(${angle})`}
        />
      ))}
      {LEMONS.map(([x, y, rotation]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rotation})`}>
          <path d={LEMON} fill="#EBC63C" stroke="#C99A1F" strokeWidth="0.8" />
          <path d="M-5 8C-6 13 -4.5 19 -1.5 22" fill="none" stroke="#FFF6BE" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
        </g>
      ))}
    </svg>
  );
}
