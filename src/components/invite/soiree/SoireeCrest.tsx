interface SoireeCrestProps {
  monogram: string;
  className?: string;
}

/** The house seal: the monogram inside an engraved double ring. */
export default function SoireeCrest({ monogram, className = "" }: SoireeCrestProps) {
  return (
    <span className={`sn-crest ${className}`}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="57.5" fill="none" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="2.2" strokeDasharray="0.5 3.13" opacity="0.7" />
        <circle cx="60" cy="60" r="46.5" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.8" />
        <path d="M60 9.5l2.2 3-2.2 3-2.2-3zM60 104.5l2.2 3-2.2 3-2.2-3z" fill="currentColor" />
      </svg>
      <span className="sn-crest-mono font-editorial">{monogram}</span>
    </span>
  );
}
