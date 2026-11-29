// Needs scroll progress to march the musicians across the screen
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import PuppetMan from "@/components/invite/perde/PuppetMan";

/** Between chapters the band crosses the screen: drummer, piper and a child with a lantern. */
export default function PerdeProcession() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-46%", "46%"]);

  return (
    <div ref={ref} className="hp-procession" aria-hidden="true">
      <motion.div className="hp-procession-row" style={{ x }}>
        <span className="hp-marcher hp-marcher-child">
          <PuppetMan kind="lantern" className="hp-walk" />
        </span>
        <span className="hp-marcher">
          <PuppetMan kind="piper" className="hp-walk hp-walk-late" />
        </span>
        <span className="hp-marcher">
          <PuppetMan kind="drummer" className="hp-walk" />
        </span>
      </motion.div>
      <span className="hp-procession-ground" />
    </div>
  );
}
