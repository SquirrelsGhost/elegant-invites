// Needs client state to let the first drop fall, paint the sketch and flood the sheet
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import PeonyBloom from "@/components/invite/peony/PeonyBloom";
import WatercolorWashCanvas from "@/components/invite/peony/WatercolorWashCanvas";
import { FLOOD_SECONDS, PAINT_SECONDS } from "@/components/invite/peony/watercolorWashRenderer";

interface AquarellePreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "painting" | "flooding";

/** Opening act: a pencil sketch of a peony on cotton paper; a tap lets watercolour flow into it until the whole sheet is washed in blush. */
export default function AquarellePrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: AquarellePreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    const next = window.setTimeout(
      () => {
        if (stage === "painting") {
          setStage("flooding");
          onReveal();
        } else onDone();
      },
      stage === "painting" ? (reduced ? 0 : PAINT_SECONDS * 1000) : reduced ? 500 : FLOOD_SECONDS * 1000,
    );
    return () => window.clearTimeout(next);
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div className="pa-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 1 }}>
      <WatercolorWashCanvas painting={stage !== "idle"} />

      <div className="pa-prelude-center">
        <p className="pa-prelude-eyebrow">{eyebrow}</p>
        <button type="button" className="pa-sketch" aria-label={openLabel} disabled={stage !== "idle"} onClick={() => setStage("painting")}>
          <PeonyBloom className="pa-sketch-bloom" painted={stage !== "idle"} leaves={[38, 152, 268]} />
          <span className="pa-sketch-plate">
            <span className="font-editorial">{monogram}</span>
          </span>
        </button>
        <p className="pa-hint">
          <span>{openLabel}</span>
          <span className="pa-hint-date">{dateLabel}</span>
        </p>
      </div>
    </motion.div>
  );
}
