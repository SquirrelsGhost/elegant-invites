// Needs client state to light the lamp, bring on the figures and push in through the screen
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import GostermelikRosette from "@/components/invite/perde/GostermelikRosette";
import PuppetMan from "@/components/invite/perde/PuppetMan";
import PuppetPrinceHorse from "@/components/invite/perde/PuppetPrinceHorse";

interface PerdePreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "lighting" | "play";

const LIGHT_MS = 1150;
const PLAY_MS = 3900;

/** Opening act: a dark room and an unlit screen. A tap lights the lamp, the figures ride on, and we step through the cloth. */
export default function PerdePrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: PerdePreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    const next = window.setTimeout(
      () => {
        if (stage === "lighting") {
          setStage("play");
          onReveal();
        } else onDone();
      },
      stage === "lighting" ? (reduced ? 0 : LIGHT_MS) : reduced ? 500 : PLAY_MS,
    );
    return () => window.clearTimeout(next);
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div className="hp-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <p className="hp-pre-text">{eyebrow}</p>

      <div className="hp-screen">
        <span className="hp-screen-cloth" aria-hidden="true" />
        <span className="hp-valance" aria-hidden="true" />
        <div className="hp-screen-stage" aria-hidden="true">
          <span className="hp-actor hp-actor-horse">
            <PuppetPrinceHorse className="hp-gallop" />
          </span>
          <span className="hp-actor hp-actor-drummer">
            <PuppetMan kind="drummer" className="hp-walk" />
          </span>
          <span className="hp-screen-ground" />
        </div>
        <button type="button" className="hp-medallion" aria-label={openLabel} disabled={stage !== "idle"} onClick={() => setStage("lighting")}>
          <span className="hp-medallion-pulse" aria-hidden="true" />
          <GostermelikRosette />
          <span className="hp-medallion-mono font-editorial">{monogram}</span>
        </button>
      </div>

      <p className="hp-pre-text hp-hint">
        <span>{openLabel}</span>
        <span className="hp-hint-date">{dateLabel}</span>
      </p>
    </motion.div>
  );
}
