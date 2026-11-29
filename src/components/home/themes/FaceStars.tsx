interface FaceStarsProps {
  /** [left %, top %, delay s] per star. */
  points: readonly (readonly [number, number, number])[];
  className?: string;
}

/** Twinkling points of light shared by the night-sky card faces. */
export default function FaceStars({ points, className = "" }: FaceStarsProps) {
  return (
    <>
      {points.map(([left, top, delay]) => (
        <i
          key={`${left}-${top}`}
          className={`hx-face-star ${className}`}
          style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
        />
      ))}
    </>
  );
}
