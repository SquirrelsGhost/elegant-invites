const TOKEN_FILLS = ["#B4372B", "#2F7F7A", "#E0A23A", "#3B4F9A"] as const;
const RAYS = Array.from({ length: 8 }, (_, i) => i * 45);

interface PerdeTokenProps {
  order: number;
}

/** A small pierced disc of coloured hide: one for every moment of the programme. */
export default function PerdeToken({ order }: PerdeTokenProps) {
  return (
    <svg className="hp-puppet hp-token" viewBox="-24 -24 48 48" aria-hidden="true">
      <circle className="hp-ink" r="21" fill={TOKEN_FILLS[order % TOKEN_FILLS.length]} />
      <circle className="hp-line hp-line-fine" r="15.5" />
      {RAYS.map((angle) => (
        <path key={angle} className="hp-perf hp-perf-gem" d="M0 -12 l2.4 3.4 l-2.4 3.4 l-2.4 -3.4 Z" transform={`rotate(${angle})`} />
      ))}
      <circle className="hp-perf hp-perf-gem" r="3" />
    </svg>
  );
}
