import FaceStars from "@/components/home/themes/FaceStars";

const SEQUINS = [
  [22, 16, 0],
  [34, 82, 1.6],
  [50, 9, 0.8],
  [66, 86, 2.3],
  [78, 18, 1.2],
  [26, 52, 2.8],
  [74, 56, 0.4],
] as const;

const PETALS = Array.from({ length: 12 }, (_, i) => i * 30);
const PETAL = "M100 100C86 72 86 44 100 22C114 44 114 72 100 100Z";
const INNER = "M100 100C92 84 92 70 100 58C108 70 108 84 100 100Z";

/** Sultanahmet Kına in miniature: ruby night, the henna medallion behind the name and the lifted red veil. */
export default function KinaFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-kina">
      <svg viewBox="0 0 200 200" className="hx-face-rosette hx-face-medallion">
        <circle cx="100" cy="100" r="98" />
        <circle cx="100" cy="100" r="92" strokeDasharray="1 5" />
        {PETALS.map((turn) => (
          <g key={turn} transform={`rotate(${turn} 100 100)`}>
            <path d={PETAL} />
            <path d={INNER} transform="rotate(15 100 100)" />
          </g>
        ))}
        <circle cx="100" cy="100" r="40" />
      </svg>
      <FaceStars points={SEQUINS} className="hx-face-sequin" />
      <span className="hx-face-veil hx-face-veil-left">
        <i />
      </span>
      <span className="hx-face-veil hx-face-veil-right">
        <i />
      </span>
    </span>
  );
}
