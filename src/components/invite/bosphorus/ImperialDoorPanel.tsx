import { useId } from "react";

interface ImperialDoorPanelProps {
  side: "left" | "right";
}

const TILE = 56;
const GOLD_STOPS = ["#6f5120", "#f8e7b4", "#b98e46", "#fff3cd", "#86642b"] as const;

/** Outline of an eight-point star (octagram) centred on cx/cy. */
function octagram(cx: number, cy: number, radius: number): string {
  const inner = radius * 0.7654;
  return Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 === 0 ? radius : inner;
    const a = (i * Math.PI) / 8;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
}

function GoldGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      {GOLD_STOPS.map((color, i) => (
        <stop key={color} offset={i / (GOLD_STOPS.length - 1)} stopColor={color} />
      ))}
    </linearGradient>
  );
}

/** Carved star boss set into the small upper and lower panels. */
function StarBoss({ gold }: { gold: string }) {
  return (
    <span className="bi-panel bi-panel-boss">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <GoldGradient id={gold} />
        </defs>
        <polygon points={octagram(50, 51.5, 44)} fill="#000" opacity="0.55" />
        <polygon points={octagram(50, 50, 44)} fill={`url(#${gold})`} />
        <polygon points={octagram(50, 50, 35)} fill="#0b2a24" />
        <polygon points={octagram(50, 50, 27)} fill="none" stroke={`url(#${gold})`} strokeWidth="1.6" />
        <circle cx="50" cy="50" r="9" fill={`url(#${gold})`} />
        <circle cx="47" cy="47" r="3" fill="#fff6d8" opacity="0.8" />
      </svg>
    </span>
  );
}

/** One leaf of the palace door: lacquered emerald wood, studded stiles and gold girih inlay. */
export default function ImperialDoorPanel({ side }: ImperialDoorPanelProps) {
  const uid = useId().replace(/:/g, "");
  const gold = `gold-${uid}`;
  const tile = `tile-${uid}`;

  return (
    <span className={`bi-door bi-door-${side}`}>
      <span className="bi-door-face">
        <span className="bi-door-studs" />
        <span className="bi-door-panels">
          <StarBoss gold={`${gold}-a`} />

          <span className="bi-panel bi-panel-arch">
            <span className="bi-arch-rim">
              <span className="bi-arch-fill">
                <svg aria-hidden="true">
                  <defs>
                    <GoldGradient id={gold} />
                    <pattern id={tile} width={TILE} height={TILE} patternUnits="userSpaceOnUse">
                      <rect width={TILE} height={TILE} fill="#0a2a24" />
                      <polygon points={octagram(28, 29.4, 27)} fill="none" stroke="#000" strokeOpacity="0.6" strokeWidth="2.4" />
                      <polygon points={octagram(28, 28, 27)} fill="#124a3d" stroke={`url(#${gold})`} strokeWidth="2" />
                      <polygon points={octagram(28, 28, 15)} fill="#0c332b" stroke={`url(#${gold})`} strokeWidth="1" />
                      <circle cx="28" cy="28" r="3.2" fill={`url(#${gold})`} />
                      <rect x="-4" y="-4" width="8" height="8" transform="rotate(45)" fill={`url(#${gold})`} />
                      <rect x="52" y="-4" width="8" height="8" transform="rotate(45 56 0)" fill={`url(#${gold})`} />
                      <rect x="-4" y="52" width="8" height="8" transform="rotate(45 0 56)" fill={`url(#${gold})`} />
                      <rect x="52" y="52" width="8" height="8" transform="rotate(45 56 56)" fill={`url(#${gold})`} />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#${tile})`} />
                </svg>
              </span>
            </span>
          </span>

          <StarBoss gold={`${gold}-b`} />
        </span>
        <span className="bi-door-sheen" />
        <span className="bi-door-shade" />
      </span>
      <span className="bi-door-edge" />
    </span>
  );
}
