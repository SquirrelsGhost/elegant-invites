import { useId, type ReactNode } from "react";

interface EmbroideryMotifProps {
  className?: string;
}

const TULIP = "M0 -96C-6 -82 -17 -71 -16 -55C-15 -44 -7 -40 0 -40C7 -40 15 -44 16 -55C17 -71 6 -82 0 -96Z";
const TULIP_SIDE = "M14 -48C28 -57 30 -78 20 -94C19 -80 13 -69 4 -62C10 -59 13 -54 14 -48Z";
const SAZ_LEAF = "M1 74C5 48 24 22 56 4C52 32 32 62 1 74Z";
const SMALL_LEAF = "M1 10C9 6 16 -3 17 -15C8 -12 3 -4 1 10Z";
const CARNATION = "M0 0C-4 -6 -12 -10 -13 -20L-9 -17L-8 -25L-4 -19L-2 -28L0 -20L2 -28L4 -19L8 -25L9 -17L13 -20C12 -10 4 -6 0 0Z";
const TENDRILS = "M0 40C3 18 13 -2 29 -17M0 86C11 91 22 87 24 78C25 71 18 68 15 73";
const VEINS = "M6 68C15 46 31 24 52 9M3 6C8 1 12 -5 14 -11";

/** One half of the spray; the other half is its mirror image. */
function half(): ReactNode {
  return (
    <>
      <path className="zb-thread" d={TENDRILS} />
      <path d={SAZ_LEAF} />
      <path d={SMALL_LEAF} />
      <path d={TULIP_SIDE} />
      <path d={CARNATION} transform="translate(30 -18) rotate(32)" />
      <circle cx="33" cy="58" r="2.3" />
      <circle cx="12" cy="-28" r="1.9" />
      <circle cx="9" cy="94" r="2" />
      <path className="zb-vein" d={VEINS} />
    </>
  );
}

/** Dival-style gold embroidery: a tulip between two carnations on curling saz leaves. Points upwards. */
export default function EmbroideryMotif({ className }: EmbroideryMotifProps) {
  const gold = useId();
  return (
    <svg viewBox="-60 -100 120 200" className={`zb-motif ${className ?? ""}`} aria-hidden="true">
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7e3ac" />
          <stop offset="0.45" stopColor="#d9b165" />
          <stop offset="1" stopColor="#a67c36" />
        </linearGradient>
      </defs>
      <g fill={`url(#${gold})`} stroke={`url(#${gold})`}>
        <path className="zb-thread" d="M0 -40V96" />
        <path d={TULIP} />
        <path d="M-5 -38L0 -45L5 -38L0 -31Z" />
        {half()}
        <g transform="scale(-1 1)">{half()}</g>
        <path className="zb-vein" d="M0 -90C-4 -75 -4 -58 0 -45M0 -90C4 -75 4 -58 0 -45" />
      </g>
    </svg>
  );
}
