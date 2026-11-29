/** Opaline Aura in miniature: a drifting pastel aura behind a pane of frosted glass, with two iridescent halos. */
export default function OpalineFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-opaline">
      <span className="hx-face-aura hx-face-aura-a" />
      <span className="hx-face-aura hx-face-aura-b" />
      <span className="hx-face-aura hx-face-aura-c" />
      <span className="hx-face-halo hx-face-halo-a" />
      <span className="hx-face-halo hx-face-halo-b" />
      <span className="hx-face-glass" />
    </span>
  );
}
