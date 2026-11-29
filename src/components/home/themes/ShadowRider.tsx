interface ShadowRiderProps {
  className?: string;
}

/** The prince on his horse as a coloured shadow-play figure (an original figure, not Karagöz). */
export default function ShadowRider({ className }: ShadowRiderProps) {
  return (
    <svg viewBox="0 0 60 60" className={className}>
      <g stroke="#2A1410" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 38L11 54M22 40L21 54M38 40L40 54M45 37L49 53" fill="none" strokeWidth="2.2" />
        <path d="M10 30C12 24 22 24 30 26C36 27 42 26 46 22L50 12L55 15L53 24C52 32 48 40 40 41C30 42 18 42 13 40C10 38 9 34 10 30Z" fill="#D9A441" />
        <path d="M10 30C6 32 5 38 7 44" fill="none" strokeWidth="1.6" />
        <path d="M20 27H36L34 37H22Z" fill="#B4372A" />
        <path d="M22 27C22 18 26 14 30 14C34 14 37 18 36 27Z" fill="#2F4FA0" />
        <circle cx="30" cy="10" r="4" fill="#F1D3A8" />
        <path d="M26 7C27 3 33 3 34 7Z" fill="#B4372A" />
        <path d="M36 20L44 8" fill="none" />
        <path d="M44 3L45.300 6.400L49 6.600L46.100 8.900L47.100 12.400L44 10.400L40.900 12.400L41.900 8.900L39 6.600L42.700 6.400Z" fill="#F2C14E" strokeWidth="0.6" />
      </g>
    </svg>
  );
}
