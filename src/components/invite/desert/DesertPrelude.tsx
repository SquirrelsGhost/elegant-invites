// Needs client state to raise the wind, blow the sand away and fly the pearl up into the sky
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import SandVeilCanvas from "@/components/invite/desert/SandVeilCanvas";
import { GUST_SECONDS, SWEEP_SECONDS } from "@/components/invite/desert/sandVeilRenderer";

interface DesertPreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "gust" | "sweeping";

type Flight = { x: number; y: number; scale: number };

/** Opening act: a pearl resting in raked sand; a tap raises the wind, which uncovers the desert and lifts the pearl into the sky as its moon. */
export default function DesertPrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: DesertPreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const [flight, setFlight] = useState<Flight | null>(null);
  const pearlRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    const next = window.setTimeout(
      () => {
        if (stage !== "gust") return onDone();
        const from = pearlRef.current?.getBoundingClientRect();
        const to = document.querySelector("[data-dp-moon]")?.getBoundingClientRect();
        if (from && to && !reduced) {
          setFlight({
            x: to.left + to.width / 2 - (from.left + from.width / 2),
            y: to.top + to.height / 2 - (from.top + from.height / 2),
            scale: to.width / (pearlRef.current?.offsetWidth || from.width),
          });
        }
        setStage("sweeping");
        onReveal();
      },
      stage === "gust" ? (reduced ? 0 : GUST_SECONDS * 1000) : reduced ? 500 : SWEEP_SECONDS * 1000,
    );
    return () => window.clearTimeout(next);
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div className="dp-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
      <SandVeilCanvas stirring={stage !== "idle"} />

      <div className="dp-prelude-center">
        <p className="dp-prelude-eyebrow dp-prelude-text">{eyebrow}</p>
        <motion.button
          ref={pearlRef}
          type="button"
          className="dp-seal"
          aria-label={openLabel}
          disabled={stage !== "idle"}
          onClick={() => setStage("gust")}
          animate={flight ?? { x: 0, y: 0, scale: 1 }}
          transition={{ duration: SWEEP_SECONDS - 0.8, ease: [0.45, 0, 0.2, 1], delay: 0.45 }}
        >
          <span className="dp-seal-rings" aria-hidden="true" />
          <span className="dp-seal-shadow" aria-hidden="true" />
          <span className="dp-seal-pulse" aria-hidden="true" />
          <span className="dp-pearl" aria-hidden="true" />
          <span className="dp-seal-mono font-editorial">{monogram}</span>
        </motion.button>
        <p className="dp-hint dp-prelude-text">
          <span>{openLabel}</span>
          <span className="dp-hint-date">{dateLabel}</span>
        </p>
      </div>
    </motion.div>
  );
}
