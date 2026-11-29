const RAYS = Array.from({ length: 48 }, (_, i) => i);
const VEIN = "M0 22L20 18L34 26L52 13L70 22L92 16L110 27L132 14L150 21L168 12L186 23L200 19M52 13L58 4L67 2M132 14L139 28L150 31";

function rayEnd(i: number): number {
  if (i % 3 === 0) return -99;
  return i % 3 === 1 ? -74 : -85;
}

/** Obsidian Gold in miniature: black volcanic glass, a slow art-deco sunburst and kintsugi veins of gold. */
export default function ObsidianFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-obsidian">
      <svg viewBox="-100 -100 200 200" className="hx-face-burst">
        {RAYS.map((i) => (
          <line key={i} x1="0" y1="-30" x2="0" y2={rayEnd(i)} strokeWidth={i % 3 === 0 ? 0.5 : 0.3} transform={`rotate(${i * 7.5})`} />
        ))}
      </svg>
      <svg viewBox="0 0 200 32" preserveAspectRatio="none" className="hx-face-vein hx-face-vein-top">
        <path d={VEIN} />
      </svg>
      <svg viewBox="0 0 200 32" preserveAspectRatio="none" className="hx-face-vein hx-face-vein-bottom">
        <path d={VEIN} />
      </svg>
      <span className="hx-face-gloss" />
    </span>
  );
}
