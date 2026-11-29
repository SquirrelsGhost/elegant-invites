// Needs Framer Motion particle burst and halo animation for the 3D scalloped wax seal medallion
"use client";

import { motion } from "framer-motion";
import type { EnvelopeStyle } from "@/types/invite.types";

interface WaxSealButtonProps {
  monogram: string;
  waxColor: string;
  accentColor: string;
  envelopeStyle: EnvelopeStyle;
  bursting: boolean;
}

const SPARKS = [
  { angle: 0, dist: 54 },
  { angle: 36, dist: 62 },
  { angle: 72, dist: 48 },
  { angle: 108, dist: 64 },
  { angle: 144, dist: 52 },
  { angle: 180, dist: 60 },
  { angle: 216, dist: 50 },
  { angle: 252, dist: 64 },
  { angle: 288, dist: 54 },
  { angle: 324, dist: 58 },
] as const;

export default function WaxSealButton({
  monogram,
  waxColor,
  accentColor,
  envelopeStyle,
  bursting,
}: WaxSealButtonProps) {
  const isMinimal = envelopeStyle === "minimal";

  return (
    <div className="relative flex h-28 w-28 items-center justify-center">
      {!isMinimal && (
        <motion.span
          aria-hidden="true"
          animate={bursting ? { scale: 1.5, opacity: 0 } : { scale: [1, 1.12, 1], opacity: [0.35, 0.65, 0.35] }}
          transition={bursting ? { duration: 0.45 } : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-1 rounded-full blur-md"
          style={{ backgroundColor: accentColor }}
        />
      )}

      {bursting &&
        SPARKS.map((spark) => {
          const rad = (spark.angle * Math.PI) / 180;
          const tx = Math.cos(rad) * spark.dist;
          const ty = Math.sin(rad) * spark.dist;
          return (
            <motion.span
              key={spark.angle}
              aria-hidden="true"
              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              animate={{ x: tx, y: ty, scale: 0, opacity: 0 }}
              transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
          );
        })}

      <motion.div
        animate={bursting ? { scale: 0.88, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-24 w-24 items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-108"
      >
        <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full drop-shadow-xl" aria-hidden="true">
          <defs>
            <radialGradient id="wax-grad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor={accentColor} stopOpacity="0.48" />
              <stop offset="55%" stopColor={waxColor} stopOpacity="1" />
              <stop offset="100%" stopColor="#0e0b09" stopOpacity="0.65" />
            </radialGradient>
          </defs>
          {isMinimal ? (
            <>
              <circle cx="60" cy="60" r="48" fill="none" stroke={accentColor} strokeWidth="1.2" strokeOpacity="0.8" />
              <circle cx="60" cy="60" r="40" fill="none" stroke={accentColor} strokeWidth="0.8" strokeOpacity="0.5" />
            </>
          ) : (
            <>
              <path
                d="M60 7c8 0 13 4 19 3 7-1 13 3 16 9 4 6 10 8 12 15 2 7-1 13 2 19 3 7 0 14-5 19-4 5-4 12-9 17-5 5-12 4-18 8-6 4-12 7-17 7s-11-3-17-7c-6-4-13-3-18-8-5-5-5-12-9-17-5-5-8-12-5-19 3-6 0-12 2-19 2-7 8-9 12-15 3-6 9-10 16-9 6 1 11-3 19-3Z"
                fill={waxColor}
              />
              <path
                d="M60 7c8 0 13 4 19 3 7-1 13 3 16 9 4 6 10 8 12 15 2 7-1 13 2 19 3 7 0 14-5 19-4 5-4 12-9 17-5 5-12 4-18 8-6 4-12 7-17 7s-11-3-17-7c-6-4-13-3-18-8-5-5-5-12-9-17-5-5-8-12-5-19 3-6 0-12 2-19 2-7 8-9 12-15 3-6 9-10 16-9 6 1 11-3 19-3Z"
                fill="url(#wax-grad)"
                opacity="0.72"
              />
              <circle cx="60" cy="60" r="36" fill="none" stroke="#FAF5EB" strokeOpacity="0.45" strokeWidth="1.2" />
              <circle cx="60" cy="60" r="32" fill="none" stroke={accentColor} strokeOpacity="0.75" strokeWidth="0.9" />
            </>
          )}
        </svg>

        <span className="font-editorial relative z-10 max-w-[4.5rem] truncate text-base font-semibold tracking-[0.16em] text-[#FAF5EB] drop-shadow-xs">
          {monogram}
        </span>
      </motion.div>
    </div>
  );
}
