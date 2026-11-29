const LOBES = Array.from({ length: 8 }, (_, i) => i * 45);
const PIERCED = Array.from({ length: 16 }, (_, i) => i * 22.5);

interface GostermelikRosetteProps {
  className?: string;
}

/** The ornament shown on the screen before the play begins: a pierced rosette on its rod. */
export default function GostermelikRosette({ className }: GostermelikRosetteProps) {
  return (
    <svg className={className ? `hp-puppet ${className}` : "hp-puppet"} viewBox="-62 -62 124 150" aria-hidden="true">
      <path className="hp-rod" d="M0 40 V88" />
      {LOBES.map((angle) => (
        <path key={angle} className="hp-ink" d="M0 -30 C12 -40 12 -54 0 -60 C-12 -54 -12 -40 0 -30 Z" fill={angle % 90 ? "#2F7F7A" : "#B4372B"} transform={`rotate(${angle})`} />
      ))}
      <circle className="hp-ink" r="40" fill="#B4372B" />
      <circle className="hp-ink" r="33" fill="#E0A23A" />
      {PIERCED.map((angle) => (
        <path key={angle} className="hp-perf hp-perf-gem" d="M0 -39 l2.2 2.6 l-2.2 2.6 l-2.2 -2.6 Z" transform={`rotate(${angle})`} />
      ))}
      <circle className="hp-ink" r="26" fill="#FFF3CF" />
    </svg>
  );
}
