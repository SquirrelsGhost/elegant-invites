interface StarRosetteProps {
  className?: string;
  /** Number of nested eight-point stars, outermost first. */
  rings?: number;
}

const square = (r: number, turn: number) =>
  [0, 1, 2, 3]
    .map((i) => {
      const a = ((turn + i * 90) * Math.PI) / 180;
      return `${(100 + r * Math.cos(a)).toFixed(2)},${(100 + r * Math.sin(a)).toFixed(2)}`;
    })
    .join(" ");

/** Seljuk-style rosette: nested eight-point stars (two squares each) with ring bands. */
export default function StarRosette({ className = "", rings = 3 }: StarRosetteProps) {
  return (
    <svg viewBox="0 0 200 200" className={`bi-rosette ${className}`} aria-hidden="true">
      <circle cx="100" cy="100" r="98" />
      <circle cx="100" cy="100" r="94" strokeDasharray="1 5" />
      {Array.from({ length: rings }, (_, i) => {
        const r = 92 - i * 17;
        return (
          <g key={i} opacity={1 - i * 0.18}>
            <polygon points={square(r, 0)} />
            <polygon points={square(r, 45)} />
            <circle cx="100" cy="100" r={(r * Math.SQRT1_2).toFixed(2)} opacity="0.5" />
          </g>
        );
      })}
      <circle cx="100" cy="100" r={92 - rings * 17 + 6} />
    </svg>
  );
}
