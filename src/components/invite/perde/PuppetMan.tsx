import { PUPPET_KITS, type PuppetKind } from "@/components/invite/perde/perdePalette";
import PuppetItem from "@/components/invite/perde/PuppetItem";

interface PuppetManProps {
  kind: PuppetKind;
  className?: string;
}

const SKIN = "#E3A066";

/** A shadow-play figure in profile: flat coloured hide, dark outline, pierced so the lamp shines through. */
export default function PuppetMan({ kind, className }: PuppetManProps) {
  const kit = PUPPET_KITS[kind];
  const [hx, hy] = kit.hand;

  return (
    <svg className={className ? `hp-puppet ${className}` : "hp-puppet"} viewBox="0 0 130 196" aria-hidden="true">
      <path className="hp-rod" d="M58 150 V196" />
      <path className="hp-ink" d="M30 168 h18 l11 -6 l-3 10 h-26 Z" fill="#2A1410" />
      <path className="hp-ink" d="M56 168 h18 l11 -6 l-3 10 h-26 Z" fill="#2A1410" />
      <path className="hp-ink" d="M32 112 Q58 122 84 112 L80 162 Q68 172 58 142 Q50 172 36 162 Z" fill={kit.trousers} />
      <path className="hp-perf" d="M42 150 h.1 M74 150 h.1 M44 132 h.1 M72 132 h.1" />
      <path className="hp-ink" d="M38 58 Q58 50 78 58 L88 116 Q58 128 28 116 Z" fill={kit.robe} />
      <path className="hp-ink" d="M31 98 Q58 108 85 98 L86 108 Q58 118 30 108 Z" fill={kit.sash} />
      <path className="hp-perf" d="M36 119 h.1 M47 122 h.1 M58 123 h.1 M69 122 h.1 M80 119 h.1" />
      <path className="hp-perf hp-perf-gem" d="M58 66 l4 5 l-4 5 l-4 -5 Z M58 80 l3.5 4.5 l-3.5 4.5 l-3.5 -4.5 Z" />
      <circle className="hp-ink" cx="60" cy="40" r="14" fill={SKIN} />
      <path className="hp-ink" d="M73 35 L82 41 L73 45 Z" fill={SKIN} />
      <circle cx="66" cy="37" r="1.9" fill="#2A1410" />
      <path className="hp-line hp-line-fine" d="M62 32 L70 31" />
      {!kit.child && <path className="hp-line" d="M67 47 q7 4 13 -1" />}
      {kit.child ? (
        <>
          <path className="hp-ink" d="M46 31 Q60 4 74 31 Z" fill={kit.hat} />
          <path className="hp-perf hp-perf-gem" d="M60 14 l2 4.5 l5 .5 l-3.8 3.2 l1.2 4.8 l-4.4 -2.6 l-4.4 2.6 l1.2 -4.8 l-3.8 -3.2 l5 -.5 Z" />
        </>
      ) : (
        <>
          <path className="hp-ink" d="M47 29 L51 8 H69 L73 29 Z" fill={kit.hat} />
          <path className="hp-line hp-line-fine" d="M60 8 Q70 4 76 14" />
          <circle className="hp-ink" cx="76" cy="16" r="2.6" fill="#2A1410" />
        </>
      )}
      <path className="hp-arm-edge" d={`M70 66 L${hx} ${hy}`} />
      <path className="hp-arm" d={`M70 66 L${hx} ${hy}`} stroke={kit.robe} />
      <circle className="hp-ink" cx={hx} cy={hy} r="4.2" fill={SKIN} />
      <PuppetItem kind={kind} />
    </svg>
  );
}
