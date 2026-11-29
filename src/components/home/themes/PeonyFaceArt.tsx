import PeonyBloom from "@/components/home/themes/PeonyBloom";

/** Peony Aquarelle in miniature: watercolour washes on paper with painted peonies in two corners. */
export default function PeonyFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-peony">
      <span className="hx-face-wash hx-face-wash-a" />
      <span className="hx-face-wash hx-face-wash-b" />
      <span className="hx-face-wash hx-face-wash-c" />
      <PeonyBloom className="hx-face-bloom hx-face-bloom-a" />
      <PeonyBloom className="hx-face-bloom hx-face-bloom-b" />
      <PeonyBloom className="hx-face-bloom hx-face-bloom-c" />
    </span>
  );
}
