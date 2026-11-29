interface ShadowDrummerProps {
  className?: string;
}

/** The drummer who leads the procession, as a coloured shadow-play figure. */
export default function ShadowDrummer({ className }: ShadowDrummerProps) {
  return (
    <svg viewBox="0 0 40 60" className={className}>
      <g stroke="#2A1410" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round">
        <path d="M15 44L14 56M25 44L26 56" fill="none" strokeWidth="2.4" />
        <path d="M11 56H17M23 56H29" fill="none" strokeWidth="1.6" />
        <path d="M12 46C11 38 12 30 14 24H26C28 30 29 38 28 46Z" fill="#2E7D74" />
        <path d="M13 34H27V40H13Z" fill="#F2C14E" />
        <circle cx="20" cy="17" r="5.5" fill="#F1D3A8" />
        <path d="M15 14L16 6H24L25 14Z" fill="#B4372A" />
        <path d="M20 6C22 3 25 3 26 5" fill="none" />
        <circle cx="9" cy="34" r="7.500" fill="#FBEFD0" />
        <circle cx="9" cy="34" r="4" fill="none" strokeWidth="0.7" />
        <path d="M26 27L33 22M12 28L5 22" fill="none" strokeWidth="1.4" />
      </g>
    </svg>
  );
}
