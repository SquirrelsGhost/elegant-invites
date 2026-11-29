// Needs a scroll-driven motion value to light the candles around the tray one by one
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { petalRing, scallopRing } from "@/components/invite/kina/hennaMandalaPaths";
import KinaCandle from "@/components/invite/kina/KinaCandle";

interface KinaCandleTrayProps {
  progress: MotionValue<number>;
}

const CANDLES = 11;
const RIM = 152;
const ENGRAVING = [
  scallopRing(28, 160, 5),
  "M158 0A158 158 0 1 1 -158 0A158 158 0 1 1 158 0 M144 0A144 144 0 1 1 -144 0A144 144 0 1 1 144 0",
  petalRing(28, 121, 142, 0.82),
  "M119 0A119 119 0 1 1 -119 0A119 119 0 1 1 119 0",
].join("");
const HENNA = petalRing(16, 66, 92, 0.9) + scallopRing(16, 62, 4);

/** The kına tepsisi seen from above: an engraved tray, henna at its heart, candles catching round the rim. */
export default function KinaCandleTray({ progress }: KinaCandleTrayProps) {
  const warmth = useTransform(progress, [0.05, 0.9], [0.15, 1], { clamp: true });

  return (
    <svg viewBox="-215 -225 430 440" className="sk-tray" aria-hidden="true">
      <defs>
        <radialGradient id="sk-flame-halo">
          <stop offset="0" stopColor="#ffd58a" stopOpacity="0.75" />
          <stop offset="0.4" stopColor="#ff9a4a" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ff9a4a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sk-tray-glow">
          <stop offset="0.45" stopColor="#ffb766" stopOpacity="0" />
          <stop offset="0.72" stopColor="#ffb766" stopOpacity="0.3" />
          <stop offset="1" stopColor="#ffb766" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sk-henna" cx="0.4" cy="0.32" r="0.85">
          <stop offset="0" stopColor="#8f2233" />
          <stop offset="0.65" stopColor="#5c1020" />
          <stop offset="1" stopColor="#3a0912" />
        </radialGradient>
        <linearGradient id="sk-wax" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9c3a2" />
          <stop offset="0.45" stopColor="#fff8ea" />
          <stop offset="1" stopColor="#c9ae88" />
        </linearGradient>
        <linearGradient id="sk-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3c2" />
          <stop offset="0.55" stopColor="#ffbe55" />
          <stop offset="1" stopColor="#f0702c" />
        </linearGradient>
        <linearGradient id="sk-tray-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8f6b33" />
          <stop offset="0.3" stopColor="#f6e6bd" />
          <stop offset="0.55" stopColor="#c9a465" />
          <stop offset="0.8" stopColor="#fff7e1" />
          <stop offset="1" stopColor="#8f6b33" />
        </linearGradient>
      </defs>

      <motion.circle r="215" fill="url(#sk-tray-glow)" style={{ opacity: warmth }} />
      <circle r="158" fill="rgb(20 4 8 / 0.55)" />
      <path d={ENGRAVING} className="sk-tray-line" />
      <circle r="132" className="sk-tray-dots" />
      <circle r="106" fill="url(#sk-henna)" stroke="url(#sk-tray-gold)" strokeWidth="1.6" />
      <circle r="98" className="sk-tray-dots" />
      <path d={HENNA} className="sk-tray-henna" />

      {Array.from({ length: CANDLES }, (_, i) => {
        const a = (i / CANDLES) * Math.PI * 2 - Math.PI / 2;
        return <KinaCandle key={i} progress={progress} at={0.08 + (i / CANDLES) * 0.72} x={Math.cos(a) * RIM} y={Math.sin(a) * RIM + 6} index={i} />;
      })}
    </svg>
  );
}
