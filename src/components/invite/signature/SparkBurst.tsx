import type { CSSProperties } from "react";

interface SparkBurstProps {
  active: boolean;
  count?: number;
  radius?: number;
}

/** Radial burst of gold sparks; purely decorative and CSS-driven. */
export default function SparkBurst({ active, count = 14, radius = 90 }: SparkBurstProps) {
  return (
    <span aria-hidden="true" className={`inv-sparks ${active ? "inv-sparks-live" : ""}`}>
      {Array.from({ length: count }, (_, i) => {
        const style = {
          "--a": `${Math.round((360 / count) * i + (i % 2) * 9)}deg`,
          "--r": `${-(radius * (0.6 + ((i * 7) % 5) / 10)).toFixed(0)}px`,
          "--dl": `${(i % 4) * 0.04}s`,
        } as CSSProperties;
        return <span key={i} className="inv-spark" style={style} />;
      })}
    </span>
  );
}
