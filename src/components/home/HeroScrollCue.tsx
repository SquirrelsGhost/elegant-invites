interface HeroScrollCueProps {
  className?: string;
}

/** A hairline with a falling gold bead that invites the first scroll. */
export default function HeroScrollCue({ className = "" }: HeroScrollCueProps) {
  return (
    <div aria-hidden="true" className={`hx-fade-in-late flex flex-col items-center gap-2 ${className}`}>
      <span className="relative block h-12 w-px overflow-hidden bg-[var(--border)]">
        <span className="hx-cue-bead absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent via-[var(--accent)] to-transparent" />
      </span>
      <span className="h-1.5 w-1.5 rotate-45 border border-[var(--accent)]" />
    </div>
  );
}
