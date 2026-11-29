// Needs client state to strike the match, light the candle and hand over to the invitation
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import CandleCanvas from "@/components/invite/soiree/CandleCanvas";
import { STRIKE_SECONDS } from "@/components/invite/soiree/candleRenderer";
import SoireeCrest from "@/components/invite/soiree/SoireeCrest";

interface CandlePreludeProps {
  monogram: string;
  host: string;
  personal: string;
  lightLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "strike" | "lit" | "leaving";

const GLOW_MS = 2100;
const LEAVE_MS = 450;

/** Opening act: a dark room and an unlit taper; one tap strikes a match and the house seal appears in candlelight. */
export default function CandlePrelude({ monogram, host, personal, lightLabel, onReveal, onDone }: CandlePreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    if (stage === "strike") {
      const catchFire = window.setTimeout(() => setStage("lit"), reduced ? 0 : STRIKE_SECONDS * 1000);
      return () => window.clearTimeout(catchFire);
    }
    if (stage === "lit") {
      const leave = window.setTimeout(
        () => {
          setStage("leaving");
          onReveal();
        },
        reduced ? 0 : GLOW_MS,
      );
      return () => window.clearTimeout(leave);
    }
    const done = window.setTimeout(onDone, LEAVE_MS);
    return () => window.clearTimeout(done);
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div ref={rootRef} className="sn-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 1.2 }}>
      <CandleCanvas phase={stage === "idle" ? "dark" : stage === "strike" ? "strike" : "lit"} lightRef={rootRef} className="sn-candle" />

      <div className="sn-prelude-center">
        <p className="vc-eyebrow sn-prelude-host">{host}</p>
        <SoireeCrest monogram={monogram} className="sn-prelude-crest" />
        <button type="button" className="sn-strike" disabled={stage !== "idle"} onClick={() => setStage("strike")}>
          <span className="sn-strike-ring" aria-hidden="true">
            <svg viewBox="0 0 48 48">
              <path d="M11 37 30.5 17.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <ellipse cx="32.6" cy="15.4" rx="3.4" ry="4.4" transform="rotate(45 32.6 15.4)" fill="currentColor" />
              <path d="M38.5 6.5v3M43 11h-3M41.2 7.8l-1.9 1.9" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />
            </svg>
          </span>
          <span className="sn-strike-label">{lightLabel}</span>
        </button>
        <p className="vc-eyebrow vc-eyebrow-dim sn-prelude-note">{personal}</p>
      </div>
    </motion.div>
  );
}
