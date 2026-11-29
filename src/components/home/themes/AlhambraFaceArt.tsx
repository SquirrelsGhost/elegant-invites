import FaceStars from "@/components/home/themes/FaceStars";
import HangingLantern from "@/components/home/themes/HangingLantern";

const STARS = [
  [6, 30, 0],
  [20, 62, 1.8],
  [34, 10, 0.9],
  [66, 8, 2.4],
  [80, 60, 0.5],
  [94, 28, 1.3],
] as const;

/** Alhambra Sapphire in miniature: sapphire night, the palace arch, two lanterns and a band of star lattice. */
export default function AlhambraFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-alhambra">
      <FaceStars points={STARS} />
      <span className="hx-face-lattice-band" />
      <span className="hx-face-arch hx-face-horseshoe" />
      <HangingLantern className="hx-face-lantern hx-face-lantern-left" />
      <HangingLantern className="hx-face-lantern hx-face-lantern-right" />
    </span>
  );
}
