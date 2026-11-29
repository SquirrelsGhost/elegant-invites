/** The sun going down behind three ridges of dunes, each with a lit face, a shadow face and a crest that catches the last light. Colours follow --n in CSS. */
export default function DuneRidges() {
  return (
    <svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" className="dp-dunes" aria-hidden="true">
      <defs>
        <radialGradient id="dp-sun-glow">
          <stop offset="0" stopColor="#ffd696" stopOpacity="0.8" />
          <stop offset="0.3" stopColor="#f6a05a" stopOpacity="0.36" />
          <stop offset="1" stopColor="#f6a05a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="dp-sun-disc">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.55" stopColor="#ffe3ac" />
          <stop offset="1" stopColor="#f8b96f" />
        </radialGradient>
      </defs>
      <g className="dp-sunset">
        <circle cx="600" cy="288" r="360" fill="url(#dp-sun-glow)" />
        <circle cx="600" cy="288" r="50" fill="url(#dp-sun-disc)" />
      </g>
      <g transform="translate(0 56)">
        <g className="dp-dune-far">
          <path className="dp-dune-far-fill" d="M-200 236 C-40 214 150 150 330 172 C470 190 560 246 720 226 C860 208 960 140 1110 152 C1250 164 1420 214 1640 196 V400 H-200Z" />
          <path className="dp-rim dp-rim-soft" d="M-200 236 C-40 214 150 150 330 172 C470 190 560 246 720 226 C860 208 960 140 1110 152 C1250 164 1420 214 1640 196" />
        </g>
        <g className="dp-dune-mid">
          <path className="dp-dune-mid-lit" d="M-200 318 C40 306 260 300 430 286 C610 270 760 214 880 160 C1010 204 1240 276 1640 300 V400 H-200Z" />
          <path className="dp-dune-mid-shade" d="M880 160 C1010 204 1240 276 1640 300 V400 H640 C760 356 866 262 880 160Z" />
          <path className="dp-rim" d="M430 286 C610 270 760 214 880 160 C866 262 760 356 640 400" />
        </g>
        <g className="dp-dune-near">
          <path className="dp-dune-near-lit" d="M-200 344 C0 330 250 316 380 296 C440 286 490 272 520 262 C680 316 900 356 1140 364 C1320 370 1480 362 1640 368 V400 H-200Z" />
          <path className="dp-dune-near-shade" d="M520 262 C680 316 900 356 1140 364 C1320 370 1480 362 1640 368 V400 H700 C640 372 540 322 520 262Z" />
          <path className="dp-rim" d="M240 318 C330 306 440 288 520 262 C540 322 640 372 700 400" />
        </g>
      </g>
    </svg>
  );
}
