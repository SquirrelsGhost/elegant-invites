/** Şehzade Fermanı in miniature: the unrolled parchment between its gold rods, ruled frame and a tuğra flourish. */
export default function FermanFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-ferman">
      <span className="hx-face-ferman-rule" />
      <svg viewBox="0 0 200 100" className="hx-face-tugra">
        <path d="M92 74V18M102 74V12M112 74V20" />
        <path d="M92 20C98 26 104 26 110 22M102 14C108 20 114 20 120 16" />
        <path d="M78 76C44 78 30 60 52 50C84 36 150 40 164 56C174 68 140 78 100 76C70 74 62 62 84 56C104 51 132 54 138 62" />
        <path d="M146 50C160 46 172 48 182 54M150 44C162 40 174 41 186 46" />
        <circle cx="96" cy="64" r="1.6" className="hx-face-tugra-dot" />
        <circle cx="108" cy="8" r="1.4" className="hx-face-tugra-dot" />
      </svg>
      <span className="hx-face-rod hx-face-rod-top" />
      <span className="hx-face-rod hx-face-rod-bottom" />
    </span>
  );
}
