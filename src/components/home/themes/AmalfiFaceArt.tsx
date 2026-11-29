import LemonSprig from "@/components/home/themes/LemonSprig";

/** Amalfi Botanical in miniature: morning sun, hanging lemon branches and the coast with its sea. */
export default function AmalfiFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-amalfi">
      <span className="hx-face-sun" />
      <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="hx-face-coast">
        <path d="M0 60V26C40 22 80 30 120 27C150 25 176 28 200 26V60Z" fill="#9FD0CB" />
        <path d="M0 60V34C18 20 44 14 66 22C82 28 92 40 110 44C80 48 40 52 0 60Z" fill="#C4D6B4" />
        <path d="M0 60V44C22 34 48 34 70 42C88 48 100 54 118 60Z" fill="#AEC59C" />
        <g fill="#FBF8EC">
          <rect x="22" y="27" width="5" height="5" />
          <rect x="29" y="24" width="4" height="6" />
          <rect x="36" y="27" width="5" height="4" />
          <rect x="44" y="25" width="4" height="5" />
        </g>
        <g stroke="#FFFFFF" strokeWidth="0.8" strokeLinecap="round" opacity="0.75">
          <path d="M132 36h16M154 44h20M124 50h12M170 34h14" />
        </g>
      </svg>
      <LemonSprig className="hx-face-sprig hx-face-sprig-left" />
      <LemonSprig className="hx-face-sprig hx-face-sprig-right" />
    </span>
  );
}
