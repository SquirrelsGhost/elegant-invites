interface PuppetPrinceHorseProps {
  className?: string;
}

const HIDE = "#DB9230";
const CLOTH = "#B4372B";
const CAPE = "#3B4F9A";
const SUIT = "#FFF3CF";
const SKIN = "#E3A066";

/** The little prince on his horse, cut like a shadow-play figure: cape flying, sceptre raised. */
export default function PuppetPrinceHorse({ className }: PuppetPrinceHorseProps) {
  return (
    <svg className={className ? `hp-puppet ${className}` : "hp-puppet"} viewBox="0 0 240 216" aria-hidden="true">
      <path className="hp-rod" d="M112 150 V216" />
      {/* tail, far legs */}
      <path className="hp-ink" d="M56 100 C34 96 24 118 30 146 C38 130 44 116 60 112 Z" fill="#2A1410" />
      <path className="hp-ink" d="M84 128 L92 158 L86 186 L96 186 L104 158 L100 130 Z" fill="#B87722" />
      <path className="hp-ink" d="M150 126 L164 150 L160 180 L170 180 L176 148 L164 122 Z" fill="#B87722" />
      {/* body, neck and head */}
      <path className="hp-ink" d="M54 104 C54 84 88 78 124 82 C152 84 170 94 170 112 C170 130 148 140 116 140 C82 142 54 132 54 104 Z" fill={HIDE} />
      <path className="hp-ink" d="M150 92 C156 70 166 52 182 42 L186 30 L193 42 C206 48 216 60 220 72 L211 80 C202 72 194 72 188 76 C182 90 178 104 170 114 Z" fill={HIDE} />
      <circle cx="198" cy="56" r="2.4" fill="#2A1410" />
      <path className="hp-line hp-line-fine" d="M213 74 l-5 -4 M186 30 l-6 14" />
      <path className="hp-ink" d="M178 44 C168 50 160 62 154 78 C160 70 164 66 168 64 C164 72 162 80 160 88 C166 78 170 72 176 68" fill="#2A1410" />
      {/* near legs: hind planted, fore lifted */}
      <path className="hp-ink" d="M66 124 L58 156 L64 190 L74 190 L72 158 L84 130 Z" fill={HIDE} />
      <path className="hp-ink" d="M152 122 L184 132 L190 158 L180 160 L176 142 L148 134 Z" fill={HIDE} />
      <path className="hp-ink" d="M62 186 h13 v6 h-13 Z M84 182 h13 v6 h-13 Z M158 176 h13 v6 h-13 Z M179 156 l12 -2 l1 6 l-12 2 Z" fill="#2A1410" />
      {/* saddle cloth and bridle */}
      <path className="hp-ink" d="M90 82 L140 84 L146 122 Q116 132 86 120 Z" fill={CLOTH} />
      <path className="hp-perf" d="M94 116 h.1 M105 120 h.1 M116 122 h.1 M127 121 h.1 M138 118 h.1" />
      <path className="hp-perf hp-perf-gem" d="M116 94 l6 7 l-6 7 l-6 -7 Z" />
      <path className="hp-line hp-line-fine" d="M207 78 C190 84 160 74 138 62" />
      <path className="hp-ink" d="M190 44 l8 14 l-9 2 Z" fill="#E8B04A" />
      {/* the prince */}
      <path className="hp-ink" d="M106 44 C84 46 66 64 58 92 C78 84 96 78 110 76 Z" fill={CAPE} />
      <path className="hp-perf" d="M72 80 h.1 M82 70 h.1 M92 62 h.1" />
      <path className="hp-ink" d="M118 80 L130 108 L140 108 L134 80 Z" fill={SUIT} />
      <path className="hp-ink" d="M128 106 h14 l6 5 h-20 Z" fill="#2A1410" />
      <path className="hp-ink" d="M104 44 Q116 36 128 44 L134 84 L102 84 Z" fill={SUIT} />
      <path className="hp-ink" d="M104 46 L132 76 L133 84 L127 84 L102 56 Z" fill={CLOTH} />
      <circle className="hp-ink" cx="116" cy="30" r="11" fill={SKIN} />
      <path className="hp-ink" d="M126 27 L133 32 L126 35 Z" fill={SKIN} />
      <circle cx="121" cy="28" r="1.6" fill="#2A1410" />
      <path className="hp-line hp-line-fine" d="M122 36 q3 2 6 0" />
      <path className="hp-ink" d="M104 24 Q116 2 128 24 Z" fill={CAPE} />
      <path className="hp-ink" d="M103 22 h26 v5 h-26 Z" fill="#E8B04A" />
      <path className="hp-ink" d="M116 8 C110 -4 122 -10 128 -2 C122 -2 120 2 120 9 Z" fill="#FFF3CF" />
      <path className="hp-arm-edge" d="M124 54 L146 46" />
      <path className="hp-arm" d="M124 54 L146 46" stroke={SUIT} />
      <path className="hp-line" d="M148 66 L148 12" />
      <path className="hp-ink" d="M148 2 l3 7 l8 1 l-6 5 l2 8 l-7 -4.5 l-7 4.5 l2 -8 l-6 -5 l8 -1 Z" fill="#E8B04A" />
      <circle className="hp-ink" cx="147" cy="46" r="4" fill={SKIN} />
    </svg>
  );
}
