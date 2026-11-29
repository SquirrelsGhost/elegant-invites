interface SkyPhaseMedallionProps {
  /** 0 = the sun touches the dunes, 1 = moon high and the sky full of stars. */
  phase: number;
}

const STARS = [
  [17, 20, 1.1],
  [28, 12, 0.8],
  [53, 17, 1],
  [22, 32, 0.7],
  [59, 31, 0.8],
  [40, 23, 0.6],
] as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, t: number) => Math.round(a + (b - a) * t);

/** A small round window onto the sky at that moment of the evening: sunset first, moon and stars later. */
export default function SkyPhaseMedallion({ phase }: SkyPhaseMedallionProps) {
  const t = clamp01(phase);
  const sky = `rgb(${mix(74, 12, t)}, ${mix(40, 17, t)}, ${mix(66, 44, t)})`;
  const moon = clamp01((t - 0.3) / 0.3);
  const moonY = 40 - t * 14;

  return (
    <svg viewBox="0 0 72 72" className="dp-phase" aria-hidden="true">
      <defs>
        <linearGradient id="dp-phase-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.2" stopColor="#f0a35e" stopOpacity="0" />
          <stop offset="0.66" stopColor="#f6c07c" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <circle cx="36" cy="36" r="33" fill={sky} />
      <circle cx="36" cy="36" r="33" fill="url(#dp-phase-glow)" opacity={1 - t * 0.92} />
      {STARS.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff7e4" opacity={clamp01((t - 0.15 - i * 0.1) / 0.2)} />
      ))}
      <circle cx="36" cy={41 + t * 26} r="8.5" fill="#fff0cc" opacity={clamp01(1 - t * 2.4)} />
      <path
        d={`M${43} ${moonY - 9} a9.5 9.5 0 1 0 8.5 14 a7.4 7.4 0 1 1 -8.5 -14`}
        fill="#fbf1de"
        opacity={moon}
      />
      <path d="M4.55 46 C16 40 26 43 36 47 C47 51 58 42 67.45 46 A33 33 0 0 1 4.55 46Z" fill={`rgb(${mix(44, 6, t)}, ${mix(24, 8, t)}, ${mix(34, 20, t)})`} />
      <circle cx="36" cy="36" r="34.4" className="dp-phase-ring" />
    </svg>
  );
}
