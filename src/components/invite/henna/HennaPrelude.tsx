// Needs client state to pipe the medallion and then let the stain take the page
"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import HennaCone from "@/components/invite/henna/HennaCone";
import { HENNA_RINGS } from "@/components/invite/henna/hennaPattern";
import InkBleedCanvas from "@/components/invite/henna/InkBleedCanvas";

interface HennaPreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "drawing" | "bleeding";

const DRAW_MS = 2300;
const BLEED_SECONDS = 1.7;

/** Opening act: a henna cone rests on a small seal; a tap pipes the whole medallion, then the stain floods the page terracotta. */
export default function HennaPrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: HennaPreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    const next = window.setTimeout(
      () => {
        if (stage === "drawing") {
          setStage("bleeding");
          onReveal();
        } else onDone();
      },
      stage === "drawing" ? (reduced ? 0 : DRAW_MS) : reduced ? 400 : BLEED_SECONDS * 1000 + 150,
    );
    return () => window.clearTimeout(next);
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div className="th-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
      <svg className="th-medallion" viewBox="-230 -230 460 460" aria-hidden="true">
        {HENNA_RINGS.map((ring, i) => (
          <path
            key={i}
            d={ring.d}
            className={`th-ring ${ring.seal ? "th-ring-seal" : ""} ${ring.dotted ? "th-ring-dotted" : ""}`}
            style={{ "--i": i, "--len": ring.len } as CSSProperties}
          />
        ))}
      </svg>

      <div className="th-prelude-center">
        <p className="th-prelude-top">
          <span className="vc-eyebrow">{eyebrow}</span>
          <span className="th-prelude-mono font-editorial">{monogram}</span>
        </p>
        <button type="button" className="th-seal" aria-label={openLabel} disabled={stage !== "idle"} onClick={() => setStage("drawing")}>
          <span className="th-cone-orbit" aria-hidden="true">
            <span className="th-cone">
              <HennaCone />
            </span>
          </span>
        </button>
        <p className="th-hint">
          <span>{openLabel}</span>
          <span className="vc-eyebrow vc-eyebrow-dim">{dateLabel}</span>
        </p>
      </div>

      <InkBleedCanvas active={stage === "bleeding" && !reduced} seconds={BLEED_SECONDS} />
    </motion.div>
  );
}
