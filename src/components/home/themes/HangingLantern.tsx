interface HangingLanternProps {
  className?: string;
}

/** A pierced brass lantern on its chain, lit from inside. */
export default function HangingLantern({ className }: HangingLanternProps) {
  return (
    <svg viewBox="0 0 20 60" className={className}>
      <path d="M10 0V22" strokeDasharray="1.6 1.6" />
      <path d="M10 22L5.500 28H14.500Z" />
      <path d="M5 28H15L17 42L10 52L3 42Z" className="hx-face-lantern-glass" />
      <path d="M10 28V52M3 42H17M6.500 28L5.500 42M13.500 28L14.500 42" strokeWidth="0.5" />
      <path d="M10 52V57" />
      <circle cx="10" cy="58" r="1.2" />
    </svg>
  );
}
