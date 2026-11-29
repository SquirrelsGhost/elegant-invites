// Needs client state to open the rose and then travel through it
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import RoseGlyph, { RoseDefs } from "@/components/invite/gul/RoseGlyph";

interface RosePreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "blooming" | "entering";

const BLOOM_MS = 2100;
const ENTER_MS = 1500;
const SEPALS = [20, 92, 164, 236, 308] as const;

/** Opening act: a rosebud rests on blush paper; a tap opens it petal by petal and the guest falls into its heart. */
export default function RosePrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: RosePreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    const next = window.setTimeout(
      () => {
        if (stage === "blooming") {
          setStage("entering");
          onReveal();
        } else onDone();
      },
      stage === "blooming" ? (reduced ? 0 : BLOOM_MS) : reduced ? 500 : ENTER_MS,
    );
    return () => window.clearTimeout(next);
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div className="gb-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <div className="gb-prelude-center">
        <p className="gb-prelude-top">
          <span className="vc-eyebrow">{eyebrow}</span>
          <span className="gb-prelude-mono font-editorial">{monogram}</span>
        </p>
        <button type="button" className="gb-rose" aria-label={openLabel} disabled={stage !== "idle"} onClick={() => setStage("blooming")}>
          <span className="gb-rose-halo" aria-hidden="true" />
          <svg viewBox="-112 -112 224 224" aria-hidden="true">
            <RoseDefs />
            <g className="gb-sepals">
              {SEPALS.map((angle) => (
                <path key={angle} d="M0 0C-13 -18 -15 -44 0 -70C15 -44 13 -18 0 0ZM0 -8V-62" transform={`rotate(${angle})`} />
              ))}
            </g>
            <RoseGlyph size={104} />
          </svg>
        </button>
        <p className="gb-hint">
          <span>{openLabel}</span>
          <span className="vc-eyebrow vc-eyebrow-dim">{dateLabel}</span>
        </p>
      </div>
    </motion.div>
  );
}
