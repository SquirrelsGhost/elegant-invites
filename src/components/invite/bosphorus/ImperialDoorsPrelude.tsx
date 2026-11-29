// Needs client state to turn the medallion lock and swing the palace doors open
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ImperialDoorPanel from "@/components/invite/bosphorus/ImperialDoorPanel";
import StarRosette from "@/components/invite/bosphorus/StarRosette";

interface ImperialDoorsPreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "unlocking" | "opening";

const UNLOCK_MS = 1300;
const OPEN_MS = 3500;

/** Opening act: emerald palace doors, unlocked by turning a gold star medallion. */
export default function ImperialDoorsPrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: ImperialDoorsPreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    const next = window.setTimeout(
      () => {
        if (stage === "unlocking") {
          setStage("opening");
          onReveal();
        } else onDone();
      },
      stage === "unlocking" ? (reduced ? 0 : UNLOCK_MS) : reduced ? 500 : OPEN_MS,
    );
    return () => window.clearTimeout(next);
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div className="bi-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
      <span className="bi-light" />
      <div className="bi-doors">
        <ImperialDoorPanel side="left" />
        <ImperialDoorPanel side="right" />
      </div>
      <span className="bi-seam" />

      <div className="bi-prelude-center">
        <p className="vc-eyebrow bi-plate">{eyebrow}</p>
        <button
          type="button"
          className="bi-lock"
          aria-label={openLabel}
          disabled={stage !== "idle"}
          onClick={() => setStage("unlocking")}
        >
          <StarRosette className="bi-lock-rosette" rings={2} />
          <span className="bi-lock-disc">
            <span className="vc-foil font-editorial">{monogram}</span>
          </span>
        </button>
        <p className="bi-plate">
          <span className="bi-hint">{openLabel}</span>
          <span className="vc-eyebrow vc-eyebrow-dim mt-2 block">{dateLabel}</span>
        </p>
      </div>
    </motion.div>
  );
}
