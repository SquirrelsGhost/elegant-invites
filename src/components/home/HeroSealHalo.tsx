interface HeroSealHaloProps {
  className?: string;
}

const TICKS = Array.from({ length: 48 }, (_, i) => i * 7.5);

/** Slow counter-rotating guilloche rings that sit behind the hero deck like a watermark seal. */
export default function HeroSealHalo({ className = "" }: HeroSealHaloProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none text-[var(--accent)] ${className}`}
    >
      <g className="hx-ring-turn">
        <circle cx="200" cy="200" r="196" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 9" />
        {TICKS.map((deg) => (
          <path
            key={deg}
            d="M200 14v9"
            stroke="currentColor"
            strokeWidth={deg % 30 === 0 ? 1.1 : 0.5}
            transform={`rotate(${deg} 200 200)`}
          />
        ))}
      </g>
      <g className="hx-ring-turn-reverse">
        <circle cx="200" cy="200" r="158" stroke="currentColor" strokeWidth="0.5" opacity="0.7" />
        <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="0.5" strokeDasharray="14 6 2 6" />
        <path d="M200 38Q200 50 212 50Q200 50 200 62Q200 50 188 50Q200 50 200 38Z" fill="currentColor" />
        <path d="M200 338Q200 350 212 350Q200 350 200 362Q200 350 188 350Q200 350 200 338Z" fill="currentColor" />
      </g>
    </svg>
  );
}
