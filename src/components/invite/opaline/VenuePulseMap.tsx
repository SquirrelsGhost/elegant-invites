// Needs a scroll-driven motion value to draw the streets and drop the pin
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface VenuePulseMapProps {
  progress: MotionValue<number>;
}

const STREETS = [
  { d: "M-20 78C120 58 220 138 340 108S520 38 620 68", from: 0, to: 0.6 },
  { d: "M84 -20C104 90 62 190 122 320", from: 0.1, to: 0.65 },
  { d: "M214 -20C200 70 250 150 226 320", from: 0.15, to: 0.7 },
  { d: "M342 -20C322 80 402 160 372 320", from: 0.2, to: 0.75 },
  { d: "M486 -20C476 100 546 200 506 320", from: 0.25, to: 0.8 },
  { d: "M-20 236C150 216 260 276 420 246S560 266 620 226", from: 0.3, to: 0.85 },
] as const;

const WATER = "M-20 166C100 176 200 116 300 156S500 206 620 156";

function Street({ d, from, to, progress }: { d: string; from: number; to: number; progress: MotionValue<number> }) {
  const pathLength = useTransform(progress, [from, to], [0, 1], { clamp: true });
  return <motion.path className="oa-map-street" d={d} style={{ pathLength }} />;
}

/** An abstract city map on glass: streets draw themselves, a canal fades in, the pin drops and keeps sending out soft rings. */
export default function VenuePulseMap({ progress }: VenuePulseMapProps) {
  const water = useTransform(progress, [0.1, 0.7], [0, 1], { clamp: true });
  const pin = useTransform(progress, [0.55, 0.8], [0, 1], { clamp: true });
  const drop = useTransform(progress, [0.55, 0.8], [-46, 0], { clamp: true });

  return (
    <div className="oa-map" aria-hidden="true">
      <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice">
        <motion.path className="oa-map-water" d={WATER} style={{ pathLength: water }} />
        {STREETS.map((street) => (
          <Street key={street.d} {...street} progress={progress} />
        ))}
      </svg>
      <motion.span className="oa-map-pin" style={{ opacity: pin, y: drop }}>
        <span className="oa-map-pulse" />
        <span className="oa-map-pulse oa-map-pulse-late" />
        <span className="oa-map-dot" />
      </motion.span>
    </div>
  );
}
