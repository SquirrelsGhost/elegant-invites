import PampasStem from "@/components/home/themes/PampasStem";

const RAYS = Array.from({ length: 12 }, (_, i) => i * 30);

/** Terracotta Henna in miniature: a terracotta colour block, the fine arch, a little sun and pampas grass. */
export default function HennaFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-henna">
      <span className="hx-face-arch hx-face-henna-arch" />
      <svg viewBox="-20 -20 40 40" className="hx-face-henna-sun">
        <circle r="5.5" />
        {RAYS.map((turn) => (
          <path key={turn} d="M0 -9V-14" transform={`rotate(${turn})`} />
        ))}
      </svg>
      <PampasStem className="hx-face-pampas hx-face-pampas-left" />
      <PampasStem className="hx-face-pampas hx-face-pampas-right" />
      <span className="hx-face-henna-base" />
    </span>
  );
}
