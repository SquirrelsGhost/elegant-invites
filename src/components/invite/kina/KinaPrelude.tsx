// Needs client state to turn the coin and then lift the veil
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import KinaCoin from "@/components/invite/kina/KinaCoin";
import KinaVeilCanvas from "@/components/invite/kina/KinaVeilCanvas";
import { LIFT_SECONDS } from "@/components/invite/kina/kinaVeilRenderer";

interface KinaPreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "turning" | "lifting";

const TURN_MS = 1000;

/** Opening act: the red veil hangs over the night, held by a gold coin; a tap turns the coin and the veil is lifted. */
export default function KinaPrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: KinaPreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    const next = window.setTimeout(
      () => {
        if (stage === "turning") {
          setStage("lifting");
          onReveal();
        } else onDone();
      },
      stage === "turning" ? (reduced ? 0 : TURN_MS) : reduced ? 500 : LIFT_SECONDS * 1000,
    );
    return () => window.clearTimeout(next);
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div className="sk-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <KinaVeilCanvas lifting={stage === "lifting"} />

      <div className="sk-prelude-center">
        <p className="vc-eyebrow">{eyebrow}</p>
        <button type="button" className="sk-coin" aria-label={openLabel} disabled={stage !== "idle"} onClick={() => setStage("turning")}>
          <span className="sk-coin-halo" aria-hidden="true" />
          <span className="sk-coin-turn">
            <KinaCoin />
            <span className="sk-coin-mono font-editorial">{monogram}</span>
          </span>
        </button>
        <p className="sk-hint">
          <span>{openLabel}</span>
          <span className="vc-eyebrow vc-eyebrow-dim">{dateLabel}</span>
        </p>
      </div>
    </motion.div>
  );
}
