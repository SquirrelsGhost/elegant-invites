interface PampasStemProps {
  className?: string;
  /** Changes the silhouette so neighbouring stems do not look identical. */
  seed?: number;
}

const f = (n: number) => n.toFixed(1);

/** Stem as a quadratic curve from the foot (60,300) to the tip; the plume is a spray of short strokes along its upper half. */
function buildPlume(seed: number): { stem: string; plume: string } {
  const tipX = 34 + seed * 9;
  const bendX = 70 - seed * 6;
  const point = (t: number) => ({
    x: (1 - t) ** 2 * 60 + 2 * (1 - t) * t * bendX + t ** 2 * tipX,
    y: (1 - t) ** 2 * 300 + 2 * (1 - t) * t * 150 + t ** 2 * 22,
  });
  let plume = "";
  for (let i = 0; i < 34; i++) {
    const t = 0.46 + (i / 33) * 0.54;
    const { x, y } = point(t);
    const side = i % 2 === 0 ? 1 : -1;
    const fullness = Math.sin(((t - 0.46) / 0.54) * Math.PI) ** 0.6;
    const length = 9 + fullness * (22 + 6 * Math.sin(i * 12.9898 + seed * 4.1));
    const lift = 16 + 14 * Math.abs(Math.sin(i * 7.31 + seed));
    plume += `M${f(x)} ${f(y)}q${f(side * length * 0.55)} ${f(-lift * 0.2)} ${f(side * length)} ${f(-lift)}`;
  }
  return { stem: `M60 300Q${f(bendX)} 150 ${f(tipX)} 22`, plume };
}

/** One stem of pampas grass in fine line art. */
export default function PampasStem({ className, seed = 0 }: PampasStemProps) {
  const { stem, plume } = buildPlume(seed);
  return (
    <svg viewBox="0 0 120 300" className={`th-pampas ${className ?? ""}`} aria-hidden="true">
      <path d={stem} />
      <path className="th-pampas-plume" d={plume} />
    </svg>
  );
}
