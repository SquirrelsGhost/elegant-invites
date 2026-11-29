// Needs the scroll position to turn the desert sunset into night behind the invitation
"use client";

import { useEffect, useRef } from "react";
import { useTransform, type MotionValue } from "framer-motion";
import DesertAirCanvas from "@/components/invite/desert/DesertAirCanvas";
import DuneRidges from "@/components/invite/desert/DuneRidges";

interface DesertSceneProps {
  /** Page scroll progress, 0 to 1. */
  progress: MotionValue<number>;
}

/** The fixed backdrop: sunset sky, stars, a small moon and the sun going down behind the dunes. Night falls over the first half of the page. */
export default function DesertScene({ progress }: DesertSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const night = useTransform(progress, [0.03, 0.5], [0, 1], { clamp: true });

  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;
    const apply = () => {
      scene.style.setProperty("--n", night.get().toFixed(3));
      scene.style.setProperty("--p", progress.get().toFixed(3));
    };
    apply();
    const stopNight = night.on("change", apply);
    const stopProgress = progress.on("change", apply);
    return () => {
      stopNight();
      stopProgress();
    };
  }, [night, progress]);

  return (
    <div ref={ref} className="dp-scene" aria-hidden="true">
      <span className="dp-sky-night" />
      <DesertAirCanvas night={night} />
      <span className="dp-moonlet">
        <span className="dp-pearl dp-pearl-sm" />
      </span>
      <DuneRidges />
    </div>
  );
}
