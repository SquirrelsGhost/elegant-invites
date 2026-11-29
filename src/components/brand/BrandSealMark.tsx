interface Props {
  className?: string;
}

const FLAP_PATH = "M5.5 12.5L24 27.5L42.5 12.5";

const SPARK_PATH =
  "M24 20.6Q24 27.5 30.9 27.5Q24 27.5 24 34.4Q24 27.5 17.1 27.5Q24 27.5 24 20.6Z";

/**
 * Brand mark: a fine-line envelope sealed with a gold four-point star.
 * Motion is pure CSS ("Brand seal motion" in globals.css) and is switched
 * off under prefers-reduced-motion, leaving the finished static mark.
 */
export default function BrandSealMark({ className = "h-8 w-8" }: Props) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`brand-seal shrink-0 overflow-visible ${className}`}
    >
      <rect
        className="brand-seal-line"
        x="4.5"
        y="11"
        width="39"
        height="27"
        rx="3"
        pathLength={360}
        stroke="var(--ink)"
        strokeWidth="1.3"
      />
      <path
        className="brand-seal-line brand-seal-flap"
        d={FLAP_PATH}
        pathLength={360}
        stroke="var(--ink)"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        className="brand-seal-gleam"
        x="4.5"
        y="11"
        width="39"
        height="27"
        rx="3"
        pathLength={360}
        stroke="var(--accent-soft)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <g className="brand-seal-spark-turn">
        <path className="brand-seal-spark" d={SPARK_PATH} fill="var(--accent)" />
      </g>
    </svg>
  );
}
