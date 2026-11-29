const SIDE_PIERCING = [86, 112, 138, 164, 190];

/** A festival lantern cut from coloured hide: teal and ruby side panes, an amber middle pane that carries the day. */
export default function HangingLantern() {
  return (
    <svg className="hp-puppet hp-lantern-art" viewBox="0 0 200 300" aria-hidden="true">
      <path className="hp-line" d="M100 0 V34" />
      <circle className="hp-ink" cx="100" cy="38" r="6" fill="none" />
      <path className="hp-ink" d="M62 70 Q100 22 138 70 Z" fill="#2A1410" />
      <path className="hp-perf hp-perf-gem" d="M100 46 l4 6 l-4 6 l-4 -6 Z M82 60 l3 4 l-3 4 l-3 -4 Z M118 60 l3 4 l-3 4 l-3 -4 Z" />
      <path className="hp-ink" d="M40 78 L66 72 V222 L40 214 Z" fill="#2F7F7A" />
      <path className="hp-ink" d="M134 72 L160 78 V214 L134 222 Z" fill="#B4372B" />
      <path className="hp-ink" d="M66 72 H134 V222 H66 Z" fill="#F2B63C" />
      <ellipse className="hp-glow" cx="100" cy="147" rx="46" ry="74" />
      {SIDE_PIERCING.map((y) => (
        <path key={y} className="hp-perf hp-perf-gem" d={`M53 ${y - 6} l4.5 6 l-4.5 6 l-4.5 -6 Z M147 ${y - 6} l4.5 6 l-4.5 6 l-4.5 -6 Z`} />
      ))}
      <path className="hp-line hp-line-fine" d="M72 80 H128 V214 H72 Z" />
      <path className="hp-perf" d="M78 86 h.1 M122 86 h.1 M78 208 h.1 M122 208 h.1 M100 84 h.1 M100 210 h.1" />
      <path className="hp-ink" d="M34 68 H166 V79 H34 Z M34 213 H166 V224 H34 Z" fill="#2A1410" />
      <path className="hp-ink" d="M66 224 Q100 268 134 224 Z" fill="#2A1410" />
      <path className="hp-line" d="M100 246 V276" />
      <path className="hp-ink" d="M100 270 l7 12 l-7 16 l-7 -16 Z" fill="#B4372B" />
    </svg>
  );
}
