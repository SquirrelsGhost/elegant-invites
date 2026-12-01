import type { CSSProperties } from "react";

interface SparkGlyphProps {
  className?: string;
  spin?: boolean;
  style?: CSSProperties;
}

/** The four-point gold star from the brand seal, used as a separator and accent. */
export default function SparkGlyph({ className = "h-3 w-3", spin = false, style }: SparkGlyphProps) {
  return (
    <svg
      viewBox="0 0 14 14"
      aria-hidden="true"
      focusable="false"
      style={style}
      className={`shrink-0 ${spin ? "hx-spin-slow" : ""} ${className}`}
    >
      <path d="M7 0Q7 7 14 7Q7 7 7 14Q7 7 0 7Q7 7 7 0Z" fill="currentColor" />
    </svg>
  );
}
