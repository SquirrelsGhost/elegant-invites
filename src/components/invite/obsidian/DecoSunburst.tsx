interface DecoSunburstProps {
  className?: string;
}

const RAYS = Array.from({ length: 72 }, (_, i) => i);

/** Art-deco sunburst of hairline gold rays, fading towards the centre and the rim. */
export default function DecoSunburst({ className }: DecoSunburstProps) {
  return (
    <svg viewBox="-200 -200 400 400" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="og-burst-fade">
          <stop offset="0.3" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="og-burst-mask">
          <circle r="200" fill="url(#og-burst-fade)" />
        </mask>
      </defs>
      <g mask="url(#og-burst-mask)" stroke="#d4af6a" strokeLinecap="round">
        {RAYS.map((i) => (
          <line key={i} x1="0" y1="-62" x2="0" y2={i % 3 === 0 ? -198 : i % 3 === 1 ? -150 : -170} strokeWidth={i % 3 === 0 ? 0.9 : 0.5} transform={`rotate(${i * 5})`} />
        ))}
      </g>
    </svg>
  );
}
