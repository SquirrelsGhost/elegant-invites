import FaceStars from "@/components/home/themes/FaceStars";

const STARS = [
  [10, 12, 0],
  [24, 28, 1.5],
  [38, 8, 0.7],
  [60, 14, 2.1],
  [72, 30, 1.1],
  [90, 40, 2.6],
] as const;

/** Desert Pearl in miniature: the pearl as the moon over dunes while sunset turns to night. */
export default function DesertFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-desert">
      <FaceStars points={STARS} />
      <span className="hx-face-dusk-sun" />
      <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="hx-face-dunes">
        <path d="M0 60V30C30 22 62 24 92 34C120 43 150 40 200 22V60Z" fill="#8E4638" />
        <path d="M0 60V44C40 34 78 30 112 20C140 30 170 40 200 44V60Z" fill="#5B2A33" />
        <path d="M0 60V52C36 50 70 46 104 38C134 48 168 54 200 56V60Z" fill="#311827" />
        <path d="M0 44C40 34 78 30 112 20M112 20C108 30 106 34 104 38" fill="none" stroke="#F6CFA0" strokeWidth="0.6" opacity="0.7" />
      </svg>
      <span className="hx-face-pearl" />
    </span>
  );
}
