// Needs client state to break the seal and unroll the decree
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import FermanRoller from "@/components/invite/ferman/FermanRoller";
import SparkBurst from "@/components/invite/signature/SparkBurst";

interface FermanPreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "breaking" | "unrolling";

const BREAK_MS = 950;
const UNROLL_MS = 3000;

/** Opening act: a rolled decree tied with lapis silk and sealed in gold wax; a tap breaks the seal and the scroll unrolls. */
export default function FermanPrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: FermanPreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    const next = window.setTimeout(
      () => {
        if (stage === "breaking") {
          setStage("unrolling");
          onReveal();
        } else onDone();
      },
      stage === "breaking" ? (reduced ? 0 : BREAK_MS) : reduced ? 500 : UNROLL_MS,
    );
    return () => window.clearTimeout(next);
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div className="sf-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <div className="sf-half sf-half-top">
        <span className="sf-table" />
        <p className="sf-prelude-eyebrow">{eyebrow}</p>
        <FermanRoller side="top" />
      </div>
      <div className="sf-half sf-half-bottom">
        <span className="sf-table" />
        <FermanRoller side="bottom" />
        <p className="sf-hint">
          <span>{openLabel}</span>
          <span className="sf-hint-date">{dateLabel}</span>
        </p>
      </div>

      <button type="button" className="sf-seal" aria-label={openLabel} disabled={stage !== "idle"} onClick={() => setStage("breaking")}>
        <span className="sf-ribbon sf-ribbon-top" aria-hidden="true" />
        <span className="sf-ribbon sf-ribbon-bottom" aria-hidden="true" />
        <span className="sf-wax" aria-hidden="true">
          <span className="sf-wax-mono font-editorial">{monogram}</span>
        </span>
        <span className="sf-wax-pulse" aria-hidden="true" />
        <SparkBurst active={stage !== "idle"} count={18} radius={120} />
      </button>
    </motion.div>
  );
}
