const PETALS = Array.from({ length: 12 }, (_, i) => i * 30);
const BEADS = Array.from({ length: 36 }, (_, i) => i * 10);

/** Gold filigree brooch that pins the four corners of the bohça together. */
export default function BohcaBrooch() {
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="zb-brooch-gold" cx="0.35" cy="0.28" r="0.9">
          <stop offset="0" stopColor="#fff3cd" />
          <stop offset="0.4" stopColor="#e0b96c" />
          <stop offset="1" stopColor="#8d6628" />
        </radialGradient>
        <radialGradient id="zb-brooch-enamel" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#1a7a62" />
          <stop offset="1" stopColor="#052019" />
        </radialGradient>
      </defs>
      <g fill="url(#zb-brooch-gold)">
        {PETALS.map((angle) => (
          <path key={angle} d="M0 -62C-17 -70 -17 -92 0 -98C17 -92 17 -70 0 -62Z" transform={`rotate(${angle})`} />
        ))}
        <circle r="70" />
      </g>
      <g fill="none" stroke="#7a5620" strokeWidth="0.8" opacity="0.7">
        {PETALS.map((angle) => (
          <path key={angle} d="M0 -68C-9 -74 -9 -87 0 -92C9 -87 9 -74 0 -68Z" transform={`rotate(${angle})`} />
        ))}
        <circle r="66" />
      </g>
      <circle r="56" fill="url(#zb-brooch-enamel)" stroke="#f6e2a8" strokeWidth="1.4" />
      <g fill="#f3dc9f">
        {BEADS.map((angle) => (
          <circle key={angle} cx="0" cy="-61" r="1.7" transform={`rotate(${angle})`} />
        ))}
      </g>
      <circle r="47" fill="none" stroke="#e0b96c" strokeWidth="0.7" strokeDasharray="1.2 3" opacity="0.8" />
    </svg>
  );
}
