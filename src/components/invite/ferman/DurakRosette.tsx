const PETALS = Array.from({ length: 8 }, (_, i) => i * 45);

/** The gold rosette that marks the end of a verse in an illuminated manuscript. */
export default function DurakRosette() {
  return (
    <svg className="sf-durak" viewBox="-20 -20 40 40" aria-hidden="true">
      {PETALS.map((angle) => (
        <path key={angle} className="sf-durak-petal" d="M0 -6 C5 -10 5 -16 0 -18 C-5 -16 -5 -10 0 -6 Z" transform={`rotate(${angle})`} />
      ))}
      <circle className="sf-durak-ring" r="6.5" />
      <circle className="sf-durak-core" r="3" />
    </svg>
  );
}
