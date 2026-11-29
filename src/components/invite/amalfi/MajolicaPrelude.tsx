// Needs client state and DOM measuring to flip the majolica tiles away in a ripple from the plate
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import LemonWreathMark from "@/components/invite/amalfi/LemonWreathMark";

interface MajolicaPreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "opening";

const TILE_COUNT = 143;
const TILES = Array.from({ length: TILE_COUNT }, (_, i) => i);
const REVEAL_MS = 650;
const OPEN_MS = 3100;

/** Opening act: a hand-painted majolica wall whose tiles flip away from a ceramic plate into daylight. */
export default function MajolicaPrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: MajolicaPreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const wallRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    const reveal = window.setTimeout(onReveal, reduced ? 0 : REVEAL_MS);
    const done = window.setTimeout(onDone, reduced ? 500 : OPEN_MS);
    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(done);
    };
  }, [stage, reduced, onReveal, onDone]);

  function open() {
    const wall = wallRef.current;
    if (wall) {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const reach = Math.hypot(cx, cy);
      wall.querySelectorAll<HTMLElement>(".ab-tile").forEach((tile) => {
        const rect = tile.getBoundingClientRect();
        const distance = Math.hypot(rect.left + rect.width / 2 - cx, rect.top + rect.height / 2 - cy);
        tile.style.setProperty("--d", `${(0.25 + (distance / reach) * 1.35).toFixed(2)}s`);
        tile.style.setProperty("--tilt", rect.left + rect.width / 2 < cx ? "-1" : "1");
      });
    }
    setStage("opening");
  }

  return (
    <motion.div className="ab-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <span className="ab-flare" />
      <div ref={wallRef} className="ab-wall" aria-hidden="true">
        {TILES.map((i) => (
          <span key={i} className="ab-tile" />
        ))}
      </div>
      <span className="ab-wall-light" />

      <div className="ab-prelude-center">
        <p className="ab-label">{eyebrow}</p>
        <button type="button" className="ab-plate" aria-label={openLabel} disabled={stage !== "idle"} onClick={open}>
          <LemonWreathMark className="ab-plate-wreath" />
          <span className="ab-plate-mono font-editorial">{monogram}</span>
        </button>
        <p className="ab-label ab-label-stack">
          <span>{openLabel}</span>
          <span className="ab-label-dim">{dateLabel}</span>
        </p>
      </div>
    </motion.div>
  );
}
