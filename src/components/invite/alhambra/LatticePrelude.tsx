// Needs client state to turn the star seal and open the carved screen
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import KhatamStar from "@/components/invite/alhambra/KhatamStar";
import LatticeScreenCanvas from "@/components/invite/alhambra/LatticeScreenCanvas";
import { OPEN_SECONDS } from "@/components/invite/alhambra/latticeScreenRenderer";

interface LatticePreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "turning" | "opening";

const TURN_MS = 650;

/** Opening act: lantern light behind a carved star screen; turning the seal makes every star widen until the wall dissolves into the moonlit court. */
export default function LatticePrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: LatticePreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    const next = window.setTimeout(
      () => {
        if (stage === "turning") {
          setStage("opening");
          onReveal();
        } else onDone();
      },
      stage === "turning" ? (reduced ? 0 : TURN_MS) : reduced ? 500 : OPEN_SECONDS * 1000,
    );
    return () => window.clearTimeout(next);
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div className="as-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <span className="as-prelude-light" aria-hidden="true" />
      <LatticeScreenCanvas opening={stage === "opening"} />

      <div className="as-prelude-center">
        <p className="as-cartouche">{eyebrow}</p>
        <button type="button" className="as-seal" aria-label={openLabel} disabled={stage !== "idle"} onClick={() => setStage("turning")}>
          <span className="as-seal-glow" aria-hidden="true" />
          <KhatamStar className="as-seal-star as-seal-star-outer" />
          <span className="as-seal-disc">
            <span className="as-seal-mono font-editorial">{monogram}</span>
          </span>
        </button>
        <p className="as-cartouche as-cartouche-hint">
          <span>{openLabel}</span>
          <span className="as-cartouche-date">{dateLabel}</span>
        </p>
      </div>
    </motion.div>
  );
}
