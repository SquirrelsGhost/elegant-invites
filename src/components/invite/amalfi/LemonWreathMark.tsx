import { LEAF_GREENS, LEMON_PATH, leafPath } from "@/components/invite/amalfi/botanicalShapes";

interface LemonWreathMarkProps {
  className?: string;
}

const LEAVES = Array.from({ length: 26 }, (_, i) => i);
const LEMON_ANGLES = [118, 242] as const;

/** Painted wreath of lemon leaves with two lemons, used on the ceramic plate. */
export default function LemonWreathMark({ className }: LemonWreathMarkProps) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true">
      <circle r="78" fill="none" stroke="#5A7452" strokeWidth="1.2" opacity="0.6" />
      {LEAVES.map((i) => {
        const angle = (i / LEAVES.length) * 360;
        const tilt = i % 2 === 0 ? 62 : 118;
        return (
          <g key={i} transform={`rotate(${angle}) translate(78 0) rotate(${tilt})`}>
            <path d={leafPath(24)} fill={LEAF_GREENS[i % LEAF_GREENS.length]} />
          </g>
        );
      })}
      {LEMON_ANGLES.map((angle) => (
        <g key={angle} transform={`rotate(${angle}) translate(78 0) rotate(${-angle}) scale(0.42) translate(0 -24)`}>
          <path d={LEMON_PATH} fill="#E9C13B" stroke="#B98D1E" strokeWidth="2" />
          <path d="M-9 16 C-11 26 -8 36 -3 42" fill="none" stroke="#FFF3B0" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
        </g>
      ))}
    </svg>
  );
}
