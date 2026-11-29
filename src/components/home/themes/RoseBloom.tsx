interface RoseBloomProps {
  className?: string;
}

const LEAVES = [18, 138, 258] as const;
const OUTER = Array.from({ length: 9 }, (_, i) => i * 40);
const MIDDLE = Array.from({ length: 7 }, (_, i) => i * 51.4 + 20);
const INNER = Array.from({ length: 5 }, (_, i) => i * 72 + 8);

/** A garden rose seen from above: three rings of round petals over sage leaves. */
export default function RoseBloom({ className }: RoseBloomProps) {
  return (
    <svg viewBox="-50 -50 100 100" className={className}>
      {LEAVES.map((turn) => (
        <path key={turn} d="M0 -22C10 -34 12 -42 2 -49C-9 -42 -8 -34 0 -22Z" fill="#8FAE86" transform={`rotate(${turn})`} />
      ))}
      <g stroke="#B5475E" strokeOpacity="0.22" strokeWidth="0.5">
        {OUTER.map((turn) => (
          <circle key={turn} cy="-24" r="14" fill="#F9CDD4" transform={`rotate(${turn})`} />
        ))}
        {MIDDLE.map((turn) => (
          <circle key={turn} cy="-15" r="11.5" fill="#F0A6B6" transform={`rotate(${turn})`} />
        ))}
        {INNER.map((turn) => (
          <circle key={turn} cy="-7.5" r="8" fill="#E07F98" transform={`rotate(${turn})`} />
        ))}
        <circle r="5" fill="#C4506B" />
      </g>
    </svg>
  );
}
