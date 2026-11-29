import ShadowDrummer from "@/components/home/themes/ShadowDrummer";
import ShadowRider from "@/components/home/themes/ShadowRider";

/** Hayal Perdesi in miniature: the lit shadow-play screen with its scalloped valance and two figures riding on. */
export default function PerdeFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-perde">
      <span className="hx-face-perde-stage" />
      <ShadowRider className="hx-face-shadow hx-face-shadow-left" />
      <ShadowDrummer className="hx-face-shadow hx-face-shadow-right" />
      <span className="hx-face-valance" />
      <span className="hx-face-perde-frame" />
    </span>
  );
}
