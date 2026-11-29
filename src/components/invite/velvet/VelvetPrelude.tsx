// Needs client state to charge the seal and part the velvet curtain
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import VelvetCurtainCanvas from "@/components/invite/velvet/VelvetCurtainCanvas";

interface VelvetPreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "charging" | "parting";

const CHARGE_MS = 1100;
const PART_MS = 3900;

/** Opening act: a champagne velvet curtain held shut by a gold seal. */
export default function VelvetPrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: VelvetPreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const reduced = useReducedMotion();
  const ringText = `${openLabel} · ${openLabel} · `.toUpperCase();

  useEffect(() => {
    if (stage === "idle") return;
    const next = window.setTimeout(
      () => {
        if (stage === "charging") {
          setStage("parting");
          onReveal();
        } else onDone();
      },
      stage === "charging" ? (reduced ? 0 : CHARGE_MS) : reduced ? 500 : PART_MS,
    );
    return () => window.clearTimeout(next);
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div className="vc-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}>
      <span className="vc-bloom" />
      <VelvetCurtainCanvas opening={stage === "parting"} />

      <div className="vc-prelude-center">
        <p className="vc-eyebrow">{eyebrow}</p>
        <button
          type="button"
          className="vc-seal"
          aria-label={openLabel}
          disabled={stage !== "idle"}
          onClick={() => setStage("charging")}
        >
          <svg viewBox="0 0 200 200" className="vc-seal-ring" aria-hidden="true">
            <defs>
              <path id="vc-ring-path" d="M100 100 m-84 0 a84 84 0 1 1 168 0 a84 84 0 1 1 -168 0" />
            </defs>
            <text className="vc-seal-ringtext">
              <textPath href="#vc-ring-path" textLength="520">
                {ringText}
              </textPath>
            </text>
          </svg>
          <svg viewBox="0 0 200 200" className="vc-seal-progress" aria-hidden="true">
            <circle cx="100" cy="100" r="66" className="vc-seal-track" />
            <circle cx="100" cy="100" r="66" pathLength={1} className="vc-seal-charge" />
          </svg>
          <span className="vc-seal-disc">
            <span className="vc-foil font-editorial">{monogram}</span>
          </span>
        </button>
        <p className="vc-eyebrow vc-eyebrow-dim">{dateLabel}</p>
      </div>
    </motion.div>
  );
}
