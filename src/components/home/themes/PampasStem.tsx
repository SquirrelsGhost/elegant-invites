interface PampasStemProps {
  className?: string;
}

const FRONDS = Array.from({ length: 9 }, (_, i) => 12 + i * 6.5);

/** One stem of pampas grass in fine line art. */
export default function PampasStem({ className }: PampasStemProps) {
  return (
    <svg viewBox="0 0 40 80" className={className}>
      <path d="M20 80C20 58 18 34 22 6" />
      {FRONDS.map((y) => (
        <path key={y} d={`M20.3 ${y + 8}L${10 + y * 0.05} ${y - 3}M20.3 ${y + 8}L${31 - y * 0.05} ${y - 3}`} />
      ))}
    </svg>
  );
}
