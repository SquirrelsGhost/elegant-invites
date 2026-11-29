import type { PuppetKind } from "@/components/invite/perde/perdePalette";

interface PuppetItemProps {
  kind: PuppetKind;
}

/** What the figure carries: a davul with its mallet, a zurna, or a lantern on a pole. */
export default function PuppetItem({ kind }: PuppetItemProps) {
  if (kind === "drummer") {
    return (
      <g>
        <path className="hp-line" d="M66 60 L84 78" />
        <circle className="hp-ink" cx="98" cy="100" r="25" fill="#F6DFA4" />
        <circle className="hp-ink" cx="98" cy="100" r="18" fill="#FFF3CF" />
        <path className="hp-line hp-line-fine" d="M98 75 L84 112 L112 112 Z M98 125 L84 88 L112 88 Z" />
        <path className="hp-perf hp-perf-gem" d="M98 96 l4 4 l-4 4 l-4 -4 Z" />
        <path className="hp-line" d="M92 66 L106 80" />
        <circle className="hp-ink" cx="107" cy="81" r="4" fill="#E0A23A" />
      </g>
    );
  }
  if (kind === "piper") {
    return (
      <g>
        <path className="hp-ink" d="M78 45 L104 62 L108 56 L120 74 L100 72 L103 67 L77 49 Z" fill="#E0A23A" />
        <path className="hp-perf" d="M86 52 h.1 M92 56 h.1 M98 60 h.1" />
        <path className="hp-note" d="M118 40 v-12 l8 -3 v12 M118 40 a3 3 0 1 1 -3 -3 M126 37 a3 3 0 1 1 -3 -3" />
      </g>
    );
  }
  return (
    <g>
      <path className="hp-line" d="M88 84 L98 22" />
      <path className="hp-line hp-line-fine" d="M98 22 V30" />
      <circle className="hp-glow" cx="98" cy="44" r="22" />
      <path className="hp-ink" d="M90 30 h16 l5 7 v14 l-5 7 h-16 l-5 -7 v-14 Z" fill="#F2B63C" />
      <path className="hp-line hp-line-fine" d="M98 30 v28 M85 44 h26" />
      <path className="hp-perf" d="M92 37 h.1 M104 37 h.1 M92 51 h.1 M104 51 h.1" />
      <path className="hp-line hp-line-fine" d="M98 58 v8" />
      <circle className="hp-ink" cx="98" cy="68" r="2.4" fill="#B4372B" />
    </g>
  );
}
