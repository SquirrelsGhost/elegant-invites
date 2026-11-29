interface PeonyBloomProps {
  className?: string;
}

const OUTER = Array.from({ length: 7 }, (_, i) => i * 51.4);
const INNER = Array.from({ length: 5 }, (_, i) => i * 72 + 30);
const STAMENS = Array.from({ length: 6 }, (_, i) => i * 60);

/** A peony in loose watercolour: translucent petals that darken where they overlap, with sage leaves. */
export default function PeonyBloom({ className }: PeonyBloomProps) {
  return (
    <svg viewBox="-50 -50 100 100" className={className}>
      <g fill="#86A488" fillOpacity="0.72">
        <path d="M0 0C16 -6 30 -22 46 -18C40 -2 22 8 0 0Z" transform="rotate(24)" />
        <path d="M0 0C16 -6 30 -22 46 -18C40 -2 22 8 0 0Z" transform="rotate(196)" />
      </g>
      {OUTER.map((turn) => (
        <ellipse key={turn} cy="-17" rx="14" ry="19" fill="#DC5F7C" fillOpacity="0.34" transform={`rotate(${turn})`} />
      ))}
      {INNER.map((turn) => (
        <ellipse key={turn} cy="-9" rx="9" ry="12" fill="#C83D62" fillOpacity="0.42" transform={`rotate(${turn})`} />
      ))}
      <circle r="5" fill="#A32C4C" fillOpacity="0.85" />
      {STAMENS.map((turn) => (
        <circle key={turn} cy="-3.2" r="1" fill="#F2C14E" transform={`rotate(${turn})`} />
      ))}
    </svg>
  );
}
