/** Shared SVG filters: the slightly ragged edge wet paint leaves on cotton paper, and a rougher one for brush strokes. */
export default function PeonyDefs() {
  return (
    <svg className="pa-defs" width="0" height="0" aria-hidden="true">
      <defs>
        <filter id="pa-wet-edge" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" />
        </filter>
        <filter id="pa-dry-brush" x="-10%" y="-40%" width="120%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09 0.6" numOctaves="2" seed="9" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.5" />
        </filter>
      </defs>
    </svg>
  );
}
