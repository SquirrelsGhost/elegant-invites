// Needs a timer and Framer Motion springs to browse the fanned suites and lift the chosen one
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import JourneyMiniCard from "@/components/home/journey/JourneyMiniCard";
import SparkGlyph from "@/components/home/SparkGlyph";
import { TEMPLATES_CATALOG } from "@/data/templatesCatalog";

interface JourneyScenePickProps {
  playing: boolean;
}

const FAN = TEMPLATES_CATALOG.slice(0, 5);
const BROWSE_ORDER = [2, 0, 3, 1, 4] as const;
const CENTER = (FAN.length - 1) / 2;

export default function JourneyScenePick({ playing }: JourneyScenePickProps) {
  const [tick, setTick] = useState(0);
  const picked = BROWSE_ORDER[tick % BROWSE_ORDER.length];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setTick((t) => t + 1), 1700);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div className="relative h-[340px] w-[320px]">
      {FAN.map((tpl, i) => {
        const spread = i - CENTER;
        const isPicked = i === picked;
        return (
          <motion.div
            key={tpl.slug}
            initial={{ opacity: 0, x: 0, y: 90, rotate: 0, scale: 0.8 }}
            animate={{
              opacity: 1,
              filter: isPicked ? "brightness(1)" : "brightness(0.78)",
              x: spread * 50,
              y: isPicked ? -34 : 30 + spread * spread * 9,
              rotate: isPicked ? 0 : spread * 12,
              scale: isPicked ? 1.24 : 0.92,
            }}
            transition={{ type: "spring", stiffness: 130, damping: 17, delay: isPicked ? 0 : 0.03 * i }}
            style={{ zIndex: isPicked ? 10 : 5 - Math.abs(spread) }}
            className="absolute left-1/2 top-1/2 -ml-[52px] -mt-[73px] h-[146px] w-[104px]"
          >
            <JourneyMiniCard tpl={tpl} />
            <motion.span
              animate={{ opacity: isPicked ? 1 : 0, scale: isPicked ? 1 : 0.92 }}
              transition={{ duration: 0.45 }}
              className="absolute -inset-1.5 rounded-2xl border border-[#e6cb95] shadow-[0_0_32px_-4px_rgba(230,203,149,0.75)]"
            />
          </motion.div>
        );
      })}

      <motion.span
        key={picked}
        initial={{ scale: 0, rotate: -90, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 14, delay: 0.25 }}
        className="absolute left-1/2 top-[14px] -ml-3 text-[#e6cb95]"
      >
        <SparkGlyph className="h-6 w-6" />
      </motion.span>
    </div>
  );
}
