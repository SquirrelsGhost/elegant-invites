interface KhatamStarProps {
  className?: string;
  /** Adds the inner octagon and a centre dot for larger uses. */
  detailed?: boolean;
}

/** The eight-point star (khatam) made of two overlapping squares: the signature ornament of this theme. */
export default function KhatamStar({ className, detailed = false }: KhatamStarProps) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true">
      <rect className="as-star-line" x="-34" y="-34" width="68" height="68" />
      <rect className="as-star-line" x="-34" y="-34" width="68" height="68" transform="rotate(45)" />
      {detailed && (
        <>
          <circle className="as-star-line" r="22" />
          <circle className="as-star-dot" r="3" />
        </>
      )}
    </svg>
  );
}
